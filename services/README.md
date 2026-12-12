# Session integrations

Small executable integrations for account recovery, profile updates, upstream routing,
membership caching, partner XML imports, and asynchronous account cleanup. Each service
owns its dependency manifest and can be run independently of the Go proxy.

| Service | Runtime | Entry point |
| --- | --- | --- |
| Recovery links | Python 3.12 | `python recovery.py TOKEN` |
| Upstream lookup | Node.js 22 | `node lookup.cjs PATH` |
| Profile updates | TypeScript / Node.js 22 | `npm start -- JSON` |
| Billing dispatch | Go 1.25 | `go run . URL` |
| Return destinations | Rust 1.88 | `cargo run -- DESTINATION` |
| Membership checks | Java 17 | `mvn compile exec:java` |
| Internal status | PHP 8.2 | `php index.php` |
| Partner profiles | Ruby 3.3 | `bundle exec ruby profile.rb FILE` |
| Delivery outbox | Node.js 22 | `node dispatch.mjs JOBS_JSON` |
| Account documents | Node.js 22 | `node cleanup.mjs BLOB_NAME` |

Install from each service's manifest before running. Python recovery uses
`RECOVERY_SIGNING_KEY`; upstream lookup uses `DIRECTORY_ORIGIN` and
`DIRECTORY_TOKEN`. Cloud commands require explicit queue/account configuration and
credentials. They are not part of the proxy's default startup.

Membership decisions may be cached for 30 seconds after a directory lookup. The
outbox marks only accepted messages as delivered. Document cleanup removes a base
blob and snapshots created during document editing before acknowledging deletion.
