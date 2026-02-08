"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const setting_entity_1 = require("../settings/entities/setting.entity");
async function seed() {
    const connection = await (0, typeorm_1.createConnection)({
        type: 'sqlite',
        database: 'db.sqlite',
        entities: [setting_entity_1.Setting],
        synchronize: false,
    });
    const settingRepo = connection.getRepository(setting_entity_1.Setting);
    const defaultSettings = [
        { key: 'site_name', value: 'Wash Express', description: 'Nom de la plateforme' },
        { key: 'contact_email', value: 'contact@washexpress.com', description: 'Email de contact principal' },
        { key: 'contact_phone', value: '+221 XX XXX XX XX', description: 'Téléphone de contact' },
        { key: 'office_address', value: 'Dakar, Sénégal', description: 'Adresse physique du siège' },
        { key: 'social_facebook', value: 'https://facebook.com/washexpress', description: 'Lien Facebook' },
        { key: 'social_instagram', value: 'https://instagram.com/washexpress', description: 'Lien Instagram' },
        { key: 'investment_min_amount', value: '5000', description: 'Montant minimum d\'investissement (F CFA)' },
        { key: 'platform_fee_percentage', value: '5', description: 'Frais de service plateforme (%)' },
        { key: 'withdrawal_min_amount', value: '10000', description: 'Seuil minimum de retrait (F CFA)' },
        { key: 'currency_symbol', value: 'F CFA', description: 'Symbole monétaire' },
        { key: 'terms_of_service_url', value: 'https://washexpress.com/terms', description: 'URL des CGU' },
        { key: 'privacy_policy_url', value: 'https://washexpress.com/privacy', description: 'URL Politique de Confidentialité' },
        { key: 'maintenance_mode', value: 'false', description: 'Activer le mode maintenance' },
        { key: 'allow_new_registrations', value: 'true', description: 'Autoriser les nouvelles inscriptions' },
    ];
    for (const s of defaultSettings) {
        const existing = await settingRepo.findOne({ where: { key: s.key } });
        if (!existing) {
            await settingRepo.save(s);
            console.log(`Seeded: ${s.key}`);
        }
        else {
            console.log(`Skipped (exists): ${s.key}`);
        }
    }
    await connection.close();
    console.log('Seeding complete!');
}
seed().catch(err => console.error(err));
//# sourceMappingURL=seed-settings.js.map