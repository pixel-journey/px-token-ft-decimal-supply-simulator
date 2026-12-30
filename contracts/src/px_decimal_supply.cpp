#include <eosio/asset.hpp>
#include <eosio/eosio.hpp>
#include <string>

using namespace eosio;

/**
 * Educational Fungible Token Precision (0..18) & MAX_AMOUNT Supply Bounds Contract.
 *
 * Teaches:
 * - Antelope asset::max_amount == (2^62 - 1) == 4,611,686,018,427,387,903 base units
 * - How choosing precision (0..18 decimals) directly caps the maximum whole-unit supply:
 *     * precision 8  -> max ~46.1 billion whole units
 *     * precision 18 -> max ~4.61 whole units!
 * - Overflow-safe supply accounting via subtraction checks (qty <= max_supply - supply)
 * - Read-only maxwhole(precision) helper so developers can inspect whole-unit capacity on-chain
 *
 * Educational example — not deployed on mainnet and not audited.
 */
CONTRACT px_decimal_supply : public contract {
public:
    using contract::contract;

    static constexpr uint64_t MAX_BASE_UNITS = static_cast<uint64_t>(asset::max_amount); // 2^62 - 1

    struct [[eosio::table]] supply_row {
        symbol token_symbol;
        uint64_t max_supply = 0;
        uint64_t supply = 0;
        name issuer;

        uint64_t primary_key() const { return token_symbol.code().raw(); }
    };

    using supplies_table = multi_index<"supplies"_n, supply_row>;

    [[eosio::action]]
    void create(const name& issuer, const asset& maximum_supply) {
        require_auth(get_self());
        check(is_account(issuer), "issuer does not exist");
        check(maximum_supply.symbol.is_valid(), "invalid symbol");
        check(maximum_supply.symbol.precision() <= 18, "precision must be 0..18");
        check(maximum_supply.is_valid() && maximum_supply.amount > 0, "maximum_supply must be positive");
        check(static_cast<uint64_t>(maximum_supply.amount) <= MAX_BASE_UNITS, "exceeds MAX_AMOUNT");

        supplies_table tbl(get_self(), get_self().value);
        check(tbl.find(maximum_supply.symbol.code().raw()) == tbl.end(), "symbol already exists");

        tbl.emplace(get_self(), [&](auto& r) {
            r.token_symbol = maximum_supply.symbol;
            r.max_supply = static_cast<uint64_t>(maximum_supply.amount);
            r.supply = 0;
            r.issuer = issuer;
        });
    }

    [[eosio::action]]
    void issue(const asset& quantity) {
        supplies_table tbl(get_self(), get_self().value);
        auto it = tbl.find(quantity.symbol.code().raw());
        check(it != tbl.end(), "symbol not found");
        require_auth(it->issuer);
        check(quantity.symbol == it->token_symbol, "precision mismatch");
        check(quantity.is_valid() && quantity.amount > 0, "must issue positive amount");

        const uint64_t amt = static_cast<uint64_t>(quantity.amount);
        check(amt <= it->max_supply - it->supply, "exceeds max_supply");
        tbl.modify(it, same_payer, [&](auto& r) { r.supply += amt; });
    }

    [[eosio::action]]
    void retire(const asset& quantity) {
        supplies_table tbl(get_self(), get_self().value);
        auto it = tbl.find(quantity.symbol.code().raw());
        check(it != tbl.end(), "symbol not found");
        require_auth(it->issuer);
        check(quantity.symbol == it->token_symbol, "precision mismatch");
        check(quantity.is_valid() && quantity.amount > 0, "must retire positive amount");

        const uint64_t amt = static_cast<uint64_t>(quantity.amount);
        check(amt <= it->supply, "retire exceeds current supply");
        tbl.modify(it, same_payer, [&](auto& r) { r.supply -= amt; });
    }

    // Read-only helper: returns the maximum whole units representable at a given precision (0..18).
    [[eosio::action, eosio::read_only]]
    uint64_t maxwhole(uint8_t precision) {
        check(precision <= 18, "precision must be 0..18");
        uint64_t scale = 1ULL;
        for (uint8_t i = 0; i < precision; ++i) {
            scale *= 10ULL;
        }
        return MAX_BASE_UNITS / scale;
    }
};
