# AEGIS-CI-TESTS

Independent, public specification tests for generic AEGIS incident-record contracts.

## Security boundary

- This repository contains only generic validation code and fictional test fixtures.
- It must not contain AEGIS private application source, credentials, private configuration, or real incident/person data.
- The private AEGIS repository may check out a specific reviewed commit of this repository for read-only validation.
- This repository has no credential, workflow, or permission that grants it access to the private AEGIS repository.
- Changes here do not deploy, modify, or trigger privileged actions in AEGIS.

## Running the tests

Requires Node.js 22 or newer. Run `npm test`.

## Scope

These tests validate the independent specification in `src/incident-contract.mjs`. A passing result proves that this public specification and its synthetic test cases pass. It does not by itself prove that the private AEGIS application integrates with or conforms to the specification. The private application must separately test any adapter or integration it implements.
