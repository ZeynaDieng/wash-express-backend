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
        synchronize: true, // Allow it to update schema
    });

    const contentRepo = connection.getRepository(Content);
    const serviceRepo = connection.getRepository(Service);

    const data = [
        {
            key: 'home.hero',
            description: 'Section Hero de la page d\'accueil',
            data: {
                title: "L'Industrie du Soin.",
                subtitle: "Infrastructures de nettoyage industriel, logistique avancée et développement d'actifs technologiques réels.",
                badge: "Standard de Qualité ISO 9001",
                bg_image: "https://images.unsplash.com/photo-1541692641319-981cc79ee10a?auto=format&fit=crop&q=80"
            }
        },
        {
            key: 'home.expertise',
            description: 'Liste des expertises sur la page d\'accueil',
            data: [
                { title: "Technologie Aquacleaning", description: "Soin haute performance sans perchloréthylène pour préserver les fibres et l'environnement.", image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&q=80", icon: "Droplets" },
                { title: "Pôle B2B & Grands Comptes", description: "Gestion logistique externalisée pour l'hôtellerie de luxe, la santé et la restauration.", image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&q=80", icon: "Building2" },
                { title: "Investissement Réel", description: "Financement participatif d'infrastructures lourdes et d'unités de production régionales.", image: "https://images.unsplash.com/photo-1454165833762-adc5065846f7?auto=format&fit=crop&q=80", icon: "BarChart3" }
            ]
        },
        {
            key: 'about.mission',
            description: 'Mission et vision de l\'entreprise',
            data: {
                badge: "Concept Éco-Responsable",
                title: "Un nettoyage de qualité Supérieure.",
                description1: "Wash Express Invest répond à un réel appel dans le domaine du nettoyage pressing de haute qualité professionnelle tout en respectant les normes environnementales qui constituent le pilier de notre concept de lavage.",
                description2: "Notre service de pressing est conçu pour répondre à vos besoins en matière de nettoyage et d'entretien. Nous sommes là pour vous offrir un résultat d'exception.",
                quote: "Confiez-nous vos vêtements afin de les nettoyer with soin et expertise. Votre linge est notre affaire.",
                quote_footer: "Votre linge est notre affaire.",
                bg_image: "https://images.unsplash.com/photo-1517677208171-0bc6799a637d?q=80&w=2000&auto=format&fit=crop"
            }
        },
        {
            key: 'about.why_choose',
            description: 'Pourquoi choisir Wash Express',
            data: [
                { title: "Hygiène Optimale", description: "Confier ses vêtements à des professionnels garantit une élimination des bactéries, virus et saletés incrustées.", icon: "ShieldCheck" },
                { title: "Impeccable", description: "Un nettoyage et un repassage parfaits, que ce soit pour vos costumes, couettes, robes, moquettes ou vêtements du quotidien.", icon: "CheckCircle2" },
                { title: "Produits de Qualité", description: "Utilisation de produits premium évitant ainsi les allergies ou irritations cutanées souvent liées aux résidus.", icon: "Droplets", badge: "Anti-Allergène" }
            ]
        },
        {
            key: 'about.educational',
            description: 'Section éducative sur le lavage machine',
            data: {
                title: "Pourquoi le lavage en machine est Recommandé ?",
                subtitle: "Au-delà de la commodité, le lavage professionnel en machine est une nécessité sanitaire et technique.",
                highlight: "La machine à laver désincruste mieux la saleté qu'un lavage à la main grâce à la rotation du tambour et aux programmes thermiques adaptés.",
                points: [
                    { title: "Hygiène & Santé", description: "Le lavage machine permet de supprimer les agents pathogènes accumulés au quotidien." },
                    { title: "Élimination Chimique", description: "Les habits neufs contiennent souvent des substances toxiques. Un lavage professionnel élimine ces risques." },
                    { title: "Efficacité Mécanique", description: "La désincrustation est nettement supérieure grâce à l'action mécanique contrôlée." }
                ]
            }
        },
        {
            key: 'vision.intro',
            description: 'Introduction à la vision d\'investissement',
            data: {
                badge: "Définition Fondamentale",
                title: "L'Investissement chez Wash Express",
                description1: "Wash express vous donne la possibilité d'affecter vos ressources dans le domaine du trading sur différents actifs dès aujourd'hui afin d'obtenir des bénéfices ou croissances futures.",
                description2: "Cela implique un investissement de fonds afin de créer de la richesse, augmenter la production ou améliorer les performances à long terme avec l'attente d'un retour sur investissement (RSI).",
                quote: "Une dépense immédiate visant à augmenter la richesse ou la capacité de production future."
            }
        },
        {
            key: 'how_it_works.steps',
            description: 'Les 5 étapes du parcours utilisateur',
            data: [
                { title: "KYC Identification", description: "Enregistrement via notre plateforme sécurisée et soumission des pièces d'identité.", icon: "Users" },
                { title: "Allocation Pack", description: "Sélection du projet d'infrastructure régionale cible.", icon: "Target" },
                { title: "Cadre Légal", description: "Signature électronique du protocole d'accord de participation.", icon: "Scale" },
                { title: "Activation", description: "Délai de 7 jours dédié à l'affectation industrielle des fonds.", icon: "Clock" },
                { title: "Dashboard", description: "Accès trimestriel aux rapports d'exploitation de l'infrastructure.", icon: "TrendingUp" }
            ]
        },
        {
            key: 'services_b2c.prestations',
            description: 'Grille des tarifs B2C',
            data: [
                { title: "Abonnement Mensuel", price: "45.000", unit: "FCFA / Mois", features: ["Vêtements Couple & Enfants", "Jusqu'à 100 vêtements / mois"], icon: "Crown", color: "blue" },
                { title: "Lavage Moquettes", price: "15.000", unit: "FCFA", features: ["Nettoyage en profondeur et désinfection."], icon: "Layers", color: "emerald" },
                { title: "Couettes 2 & 3 Places", price: "3.000", unit: "FCFA / Unité", features: ["Réductions pour 5 couettes"], icon: "BedDouble", color: "violet", badge: "Offre Spéciale" },
                { title: "Lavage Chaussures", price: "5.000", unit: "FCFA / Paire", features: ["Sneakers, Cuir & Daim", "Traitement anti-odeur"], icon: "Zap", color: "amber" },
                { title: "Repassage Express", price: "1.500", unit: "FCFA / Article", features: ["Finition main", "Prêt en 2h"], icon: "Zap", color: "blue" },
                { title: "Linge au Poids", price: "2.500", unit: "FCFA / Kg", features: ["Lavage + Séchage + Pliage", "Minimum 5kg"], icon: "Layers", color: "emerald" },
                { title: "Tapis d'Orient", price: "25.000", unit: "FCFA / m2", features: ["Soin traditionnel", "Séchage naturel"], icon: "ShieldCheck", color: "violet" },
                { title: "Ameublement", price: "8.500", unit: "FCFA / Fauteuil", features: ["Injection/Extraction", "Suppression des taches"], icon: "Droplets", color: "cyan" }
            ]
        },
        {
            key: 'services_b2b.solutions',
            description: 'Solutions pour les entreprises',
            data: [
                { title: "Hôtellerie de Luxe", description: "Gestion intégrale du linge de chambre et nappage avec service voiturier dédié. Standard 5 étoiles garanti.", icon: "Building2" },
                { title: "Secteur Médical", description: "Protocoles de désinfection certifiés et traçabilité hospitalière pour le linge plat et uniformes.", icon: "ShieldCheck" },
                { title: "Corporate & Flottes", description: "Gestion des uniformes pour compagnies aériennes, sécurité et grands groupes industriels.", icon: "Users" },
                { title: "Logistique Express", description: "Collecte et livraison massifiée avec suivi temps réel pour collectivités et institutions étatiques.", icon: "Truck" }
            ]
        },
        {
            key: 'legal.sections',
            description: 'Sections de la page Mentions Légales',
            data: [
                { title: "Identification Juridique", text: "Wash Express Invest Group est une Holding Industrielle immatriculée au RCCM SN-DKR-2018-B-12345. Siège social : Boulevard de la République, Dakar." },
                { title: "Confidentialité KYC", text: "Conformément aux normes bancaires internationales, les données de participation sont chiffrées en AES-256 et auditées annuellement." }
            ]
        },
        {
            key: 'privacy.sections',
            description: 'Sections de la page Confidentialité',
            data: [
                { title: "Protection des Données", text: "Nous nous engageons à protéger vos données personnelles. Toutes les informations collectées sont utilisées exclusivement dans le cadre de votre relation commerciale avec Wash Express Invest." },
                { title: "Cookies & Traceurs", text: "Ce site utilise des cookies techniques nécessaires à son bon fonctionnement. Aucun cookie publicitaire tiers n'est utilisé sans votre consentement explicite." }
            ]
        },
        {
            key: 'contact.info',
            description: 'Informations de contact (icônes et valeurs)',
            data: [
                { icon: "MapPin", label: "Siège Administratif", val: "Zone Industrielle, Dakar, Sénégal" },
                { icon: "Mail", label: "Canal Institutionnel", val: "contact@washexpressinvest.com" },
                { icon: "Phone", label: "Ligne Directe", val: "+221 33 800 00 00" }
            ]
        },
        {
            key: 'invest_packs.hero',
            description: 'Section Hero de la page des Packs',
            data: {
                title: "Packs d'Infrastructure",
                subtitle: "Sélectionnez votre niveau d'engagement dans l'économie réelle.",
                badge: "Opportunités Actives"
            }
        },
        {
            key: 'global.footer',
            description: 'Configuration du bas de page',
            data: {
                tagline: "Leader de l'entretien textile industriel. Excellence opérationnelle et adossement sur actifs tangibles réels.",
                support_phone: "+221 33 800 00 00",
                villes: ["Abidjan", "Dakar", "Paris"]
            }
        },
        {
            key: 'global.disclaimer',
            description: 'Avis de conformité industrielle',
            data: {
                title: "Avis de Conformité Industrielle",
                text: "Wash Express Invest opère dans le secteur de l'économie réelle via le financement d'infrastructures physiques. Ce portail est purement informatif et ne constitue pas une offre de placement financier public régulé. Une période de carence administrative de 7 jours est requise pour l'allocation des fonds sur les bons de commande industriels. Paiement sécurisé et garantie sur actif tangible à 100%."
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

    // Seed Services Table (Structured)
    console.log('Seeding Services Table...');
    const servicesB2C = [
        { title: "Abonnement Mensuel", price: 45000, unit: "FCFA / Mois", features: ["Vêtements Couple & Enfants", "Jusqu'à 100 vêtements / mois"], icon: "Crown", color: "blue", category: "B2C", description: "Nettoyage complet pour toute la famille." },
        { title: "Lavage Moquettes", price: 15000, unit: "FCFA", features: ["Nettoyage en profondeur et désinfection."], icon: "Layers", color: "emerald", category: "B2C", description: "Élimination des taches et acariens." },
        { title: "Couettes 2 & 3 Places", price: 3000, unit: "FCFA / Unité", features: ["Réductions pour 5 couettes"], icon: "BedDouble", color: "violet", badge: "Offre Spéciale", category: "B2C", description: "Lavage haute température et séchage délicat." },
        { title: "Lavage Chaussures", price: 5000, unit: "FCFA / Paire", features: ["Sneakers, Cuir & Daim", "Traitement anti-odeur"], icon: "Zap", color: "amber", category: "B2C", description: "Restauration complète de vos chaussures." },
        { title: "Repassage Express", price: 1500, unit: "FCFA / Article", features: ["Finition main", "Prêt en 2h"], icon: "Zap", color: "blue", category: "B2C", description: "Pressage professionnel ultra-rapide." },
        { title: "Linge au Poids", price: 2500, unit: "FCFA / Kg", features: ["Lavage + Séchage + Pliage", "Minimum 5kg"], icon: "Layers", color: "emerald", category: "B2C", description: "Solution économique pour le linge du quotidien." },
        { title: "Tapis d'Orient", price: 25000, unit: "FCFA / m2", features: ["Soin traditionnel", "Séchage naturel"], icon: "ShieldCheck", color: "violet", category: "B2C", description: "Expertise textile pour tapis précieux." },
        { title: "Ameublement", price: 8500, unit: "FCFA / Fauteuil", features: ["Injection/Extraction", "Suppression des taches"], icon: "Droplets", color: "cyan", category: "B2C", description: "Nettoyage à domicile de vos canapés et fauteuils." }
    ];

    const servicesB2B = [
        { title: "Hôtellerie de Luxe", description: "Gestion intégrale du linge de chambre et nappage avec service voiturier dédié. Standard 5 étoiles garanti.", icon: "Building2", category: "B2B", color: "blue" },
        { title: "Secteur Médical", description: "Protocoles de désinfection certifiés et traçabilité hospitalière pour le linge plat et uniformes.", icon: "ShieldCheck", category: "B2B", color: "emerald" },
        { title: "Corporate & Flottes", description: "Gestion des uniformes pour compagnies aériennes, sécurité et grands groupes industriels.", icon: "Users", category: "B2B", color: "blue" },
        { title: "Logistique Express", description: "Collecte et livraison massifiée avec suivi temps réel pour collectivités et institutions étatiques.", icon: "Truck", category: "B2B", color: "cyan" }
    ];

    for (const s of [...servicesB2C, ...servicesB2B]) {
        let service = await serviceRepo.findOne({ where: { title: s.title } });
        if (!service) {
            service = serviceRepo.create(s);
        } else {
            Object.assign(service, s);
        }
        await serviceRepo.save(service);
        console.log(`Synced Service: ${s.title}`);
    }

    // Seed Products
    console.log('Seeding Products...');
    const products = [
        { name: "Lessive Liquide Premium", price: 9500, description: "Formule concentrée pour un nettoyage en profondeur tout en préservant les fibres.", category: "Detergents", image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80", stock: 100 },
        { name: "Kit Entretien Cuir", price: 12000, description: "Nettoyant et baume protecteur pour prolonger la vie de vos cuirs.", category: "Specialty", image: "https://images.unsplash.com/photo-1590674899484-13da0d1b58f5?auto=format&fit=crop&q=80", stock: 50 },
        { name: "Spray Désinfectant", price: 4500, description: "Élimine 99.9% des bactéries et rafraîchit les textiles délicats.", category: "Hygiene", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80", stock: 200 },
        { name: "Soin Sneakers Luxe", price: 15000, description: "Nettoyage complet et imperméabilisation pour vos baskets de marque.", category: "Accessoires", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80", stock: 30 },
        { name: "Parfum de Linge", price: 6500, description: "Une brume délicate pour parfumer durablement votre dressing.", category: "Accessoires", image: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&q=80", stock: 80 },
        { name: "Housse de Protection", price: 8500, description: "Housse respirante pour protéger vos costumes et robes de soirée.", category: "Organisation", image: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?auto=format&fit=crop&q=80", stock: 150 }
    ];

    for (const p of products) {
        const existing = await connection.query('SELECT id FROM product WHERE name = ?', [p.name]);
        if (existing.length === 0) {
            await connection.query(
                'INSERT INTO product (id, name, price, description, category, image, stock, createdAt, updatedAt) VALUES (lower(hex(randomblob(16))), ?, ?, ?, ?, ?, ?, datetime("now"), datetime("now"))',
                [p.name, p.price, p.description, p.category, p.image, p.stock]
            );
            console.log(`Added Product: ${p.name}`);
        } else {
            await connection.query(
                'UPDATE product SET price = ?, description = ?, category = ?, image = ?, stock = ?, updatedAt = datetime("now") WHERE name = ?',
                [p.price, p.description, p.category, p.image, p.stock, p.name]
            );
            console.log(`Updated Product: ${p.name}`);
        }
    }

    // Seed Packs
    console.log('Seeding Packs...');
    const packs = [
        { id: 'standard', name: 'Pack Standard', mise: 50000, gain: 85000, carence: '21 Jours', color: '#e5e7eb', features: "Gain estimé: 85.000 FRS,Support client" },
        { id: 'elixir', name: 'Pack Elixir', mise: 100000, gain: 180000, carence: '21 Jours', color: '#38bdf8', features: "Gain estimé: 180.000 FRS,Support prioritaire" },
        { id: 'classic', name: 'Pack Classic', mise: 300000, gain: 540000, carence: '21 Jours', color: '#facc15', features: "Gain estimé: 540.000 FRS,Gestion assistée" },
        { id: 'premium', name: 'Pack Premium', mise: 600000, gain: 1080000, carence: '21 Jours', color: '#4ade80', features: "Gain estimé: 1.080.000 FRS,Full Conciergerie" }
    ];

    for (const p of packs) {
        const existing = await connection.query('SELECT id FROM pack WHERE name = ?', [p.name]);
        if (existing.length === 0) {
            await connection.query(
                'INSERT INTO pack (id, name, mise, gain, carence, color, features, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, datetime("now"), datetime("now"))',
                [p.id, p.name, p.mise, p.gain, p.carence, p.color, p.features]
            );
            console.log(`Added Pack: ${p.name}`);
        } else {
            await connection.query(
                'UPDATE pack SET id = ?, mise = ?, gain = ?, carence = ?, color = ?, features = ?, updatedAt = datetime("now") WHERE name = ?',
                [p.id, p.mise, p.gain, p.carence, p.color, p.features, p.name]
            );
            console.log(`Updated Pack: ${p.name}`);
        }
    }

    await connection.close();
    console.log('Migration complete!');
}

migrate().catch(err => console.error(err));
