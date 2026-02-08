"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const content_entity_1 = require("../contents/entities/content.entity");
const service_entity_1 = require("../services/entities/service.entity");
const product_entity_1 = require("../products/entities/product.entity");
const pack_entity_1 = require("../packs/entities/pack.entity");
async function migrate() {
    const connection = await (0, typeorm_1.createConnection)({
        type: 'sqlite',
        database: 'db.sqlite',
        entities: [content_entity_1.Content, service_entity_1.Service, product_entity_1.Product, pack_entity_1.Pack],
        synchronize: true,
    });
    const contentRepo = connection.getRepository(content_entity_1.Content);
    const serviceRepo = connection.getRepository(service_entity_1.Service);
    const data = [
        {
            key: 'services_b2c.hero',
            description: 'Section d\'introduction de la page Services B2C',
            data: {
                title: "NOS PRESTATIONS",
                subtitle: "Gagnez du temps, Nous gérons le reste pour vous. Plus besoin de vous déplacer obligatoirement.",
                description: "Notre service de ramassage se met à votre disposition.",
                points: [
                    "Ramassage des vêtements 5 fois / mois.",
                    "Les livraisons se font chaque vendredi"
                ]
            }
        }
    ];
    console.log('Migrating Content...');
    for (const item of data) {
        let content = await contentRepo.findOne({ where: { key: item.key } });
        if (!content) {
            content = contentRepo.create(item);
        }
        else {
            content.data = item.data;
            content.description = item.description;
        }
        await contentRepo.save(content);
        console.log(`Synced: ${item.key}`);
    }
    console.log('Cleaning existing B2C services...');
    await connection.query('DELETE FROM service WHERE category = "B2C"');
    console.log('Seeding Precise Services Table...');
    const servicesB2C = [
        {
            title: "Abonnement mensuel",
            price: 45000,
            unit: "/ Mois",
            features: ["Vêtements couple et enfants", "( 100 vêtements/ mois )"],
            icon: "Crown",
            color: "blue",
            category: "B2C",
            description: "Solution complète pour la famille."
        },
        {
            title: "Lavage de moquettes",
            price: 15000,
            unit: "Frs / Mois",
            features: ["Nettoyage en profondeur", "Traitement anti-acariens"],
            icon: "Layers",
            color: "emerald",
            category: "B2C",
            description: "Entretien de vos sols."
        },
        {
            title: "Couettes 2 & 3 places",
            price: 3000,
            unit: "Frs / Couette",
            features: ["Réductions pour 5 couettes", "Nettoyage haute performance"],
            icon: "BedDouble",
            color: "violet",
            badge: "Offre Spéciale",
            category: "B2C",
            description: "Soin de votre literie."
        }
    ];
    for (const s of servicesB2C) {
        const service = serviceRepo.create(s);
        await serviceRepo.save(service);
        console.log(`Added Service: ${s.title}`);
    }
    await connection.close();
    console.log('Migration complete!');
}
migrate().catch(err => console.error(err));
//# sourceMappingURL=migrate-user-services.js.map