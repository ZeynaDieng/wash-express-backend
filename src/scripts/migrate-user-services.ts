import { createConnection } from 'typeorm';
import { Content } from '../contents/entities/content.entity';
import { Service } from '../services/entities/service.entity';
import { Product } from '../products/entities/product.entity';
import { Pack } from '../packs/entities/pack.entity';

async function migrate() {
    const connection = await createConnection({
        type: 'sqlite',
        database: 'db.sqlite',
        entities: [Content, Service, Product, Pack],
        synchronize: true,
    });

    const contentRepo = connection.getRepository(Content);
    const serviceRepo = connection.getRepository(Service);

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
        } else {
            content.data = item.data;
            content.description = item.description;
        }
        await contentRepo.save(content);
        console.log(`Synced: ${item.key}`);
    }

    // Clear existing B2C services to match user's exact list
    console.log('Cleaning existing B2C services...');
    await connection.query('DELETE FROM service WHERE category = "B2C"');

    // Seed Services Table (Structured)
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
