---
trigger: always_on
---

# Sync with `bastion-ha`

Whenever you add, modify, or fix a feature, bug, car asset, or `geely_connect` API capability in `geely-connect-card` (`/Users/islamek/ai/geely-connect-card`), you MUST also mirror the equivalent change into `/Users/islamek/bastion/bastion-ha` so that both apps stay in feature parity:

- **Model & Actions**: `src/carModel.ts`, `src/carActions.ts`, `src/alerts.ts` → `/Users/islamek/bastion/bastion-ha/src/lib/Car/`
- **UI**: `src/components/GeelyCard.svelte` → `/Users/islamek/bastion/bastion-ha/src/lib/Modal/CarModal.svelte` (preserve `bastion-ha`'s server-side `ChargingHistory.svelte`, `/_api/car/charging`, `LocationMap.svelte`, and native modals)
- **Translations**: `src/i18n.ts` (`en` & `hr`) → `/Users/islamek/bastion/bastion-ha/static/translations/en.json` and `hr.json`
- **Car renders**: `src/assets/starray-white-*.webp` → `/Users/islamek/bastion/bastion-ha/static/car/starray-*.webp`
- Run tests in both repositories after syncing.
