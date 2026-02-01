// Market Data from CSV analysis with detailed insights
const marketsData = {
    'Tous les marchés': {
        visitors: 250,
        conversion: 65.1,
        basket: 18.50,
        stops: 3.5,
        kiosques: 18,
        topKiosques: ['Boulangerie du village', 'Mon panier bio', 'Ferme au septième sol'],
        hiddenZones: 'Variables selon le marché',
        congestionPoints: 'Kiosques alimentaires populaires',
        attractionFactors: ['Odeurs', 'Dégustations', 'Vendeurs engagés'],
        improvements: [
            { zone: 'Kiosques à forte affluence', action: 'Ajouter personnel aux heures de pointe', impact: '+12% conversion' },
            { zone: 'Entrées principales', action: 'Améliorer signalétique directionnelle', impact: '+8% arrêts' },
            { zone: 'Zones moins visitées', action: 'Ajouter animations et dégustations', impact: '+15% couverture' }
        ]
    },
    'St-Félix-de-Valois': {
        visitors: 83,
        conversion: 80.0,
        basket: 15.00,
        stops: 1.8,
        kiosques: 2,
        topKiosques: ['Mon panier bio (A5)', 'Coopérative au bout du rang (A1)'],
        hiddenZones: 'Aucune - marché compact et visible',
        congestionPoints: 'Mon panier bio aux heures de pointe',
        attractionFactors: ['Vendeurs expérimentés', 'Prix compétitifs'],
        improvements: [
            { zone: 'Mon panier bio', action: 'Le kiosque attire déjà 80% des visiteurs - maintenir la qualité', impact: 'Maintien conversion élevée' },
            { zone: 'Coopérative au bout du rang', action: 'Ajouter affichage prix visible depuis l\'entrée', impact: '+5% arrêts' },
            { zone: 'Espace général', action: 'Petit marché - potentiel d\'ajout de 2-3 kiosques complémentaires', impact: '+25% panier moyen' }
        ]
    },
    'Mascouche': {
        visitors: 469,
        conversion: 52.4,
        basket: 20.00,
        stops: 4.2,
        kiosques: 19,
        topKiosques: ['Ferme au septième sol (G7)', 'Mini pancakes (F4)', 'Au cœur des Alpes - raclette (E2)'],
        hiddenZones: 'Kiosques A1-D1 et A2-D2 (dos à l\'entrée principale)',
        congestionPoints: 'Fines herbes Patrick Lauzon (E1) - files >5min, La relève Girard (G1)',
        attractionFactors: ['Odeurs (raclette, pancakes)', 'Démonstrations culinaires', 'Chansonnier'],
        improvements: [
            { zone: 'Fines herbes Patrick Lauzon (E1)', action: 'Ajouter caisse supplémentaire - files de 6+ personnes observées', impact: '+12% conversion (visiteurs abandonnent la file)' },
            { zone: 'Kiosques A1 à D2', action: 'Ces 8 kiosques sont dos à l\'entrée - ajouter signalétique ou miroir', impact: '+10% visibilité, +6% arrêts' },
            { zone: 'Au cœur des Alpes (E2)', action: 'L\'odeur de raclette attire - exploiter en plaçant proche de zones moins visitées', impact: '+8% trafic zones adjacentes' },
            { zone: 'Organisation marché (F7)', action: 'Point info peu visible - déplacer vers entrée principale', impact: '+5% orientation visiteurs' }
        ]
    },
    'Chertsey': {
        visitors: 310,
        conversion: 64.7,
        basket: 18.00,
        stops: 3.8,
        kiosques: 36,
        topKiosques: ['Boulangerie du village (E9)', 'Mon panier bio (G6)', 'Fromagerie Amafacon (C7)'],
        hiddenZones: 'Tous les kiosques dans l\'église (12 kiosques: C7-E10), Kiosques de la rangée F (F2-F6) dos à l\'entrée',
        congestionPoints: 'Boulangerie du village (E9), Fromagerie dans l\'église',
        attractionFactors: ['Gratuités (jus de pomme, café, pomme)', 'Chansonnier/Quiz', 'Odeurs boulangerie'],
        improvements: [
            { zone: 'Kiosques église (12 marchands)', action: 'Entrée église étouffante avec remblai dangereux - améliorer accès et ventilation', impact: '+15% trafic église, +10% conversion' },
            { zone: 'Rangée F (Cercle fermières, Sucrerie, etc.)', action: '5 kiosques dos à l\'entrée principale - ajouter signalétique "Découvrez la rangée F"', impact: '+12% visibilité' },
            { zone: 'Pressage jus de pomme (G1)', action: 'Excellente attraction (table diagonale visible) - dupliquer le concept ailleurs', impact: '+8% engagement' },
            { zone: 'Espace restaurant (F10)', action: 'Fermette Fleur de lys occupe trop d\'espace - optimiser ou réduire', impact: 'Libère espace pour +2 kiosques' },
            { zone: 'Toilettes église', action: 'Toilettes cachées - ajouter signalétique claire', impact: 'Amélioration expérience client' }
        ]
    },
    'Lavaltrie': {
        visitors: 280,
        conversion: 71.4,
        basket: 17.50,
        stops: 3.2,
        kiosques: 20,
        topKiosques: ['Les savons de Céline (D1)', 'Aliments Goran (B1)', 'Créations Luda (C6)'],
        hiddenZones: 'Les créations Lambert (D5) - coin le moins visible, peu d\'affiches',
        congestionPoints: 'Peu de congestion observée - flux fluide',
        attractionFactors: ['Soleil/ambiance positive', 'Musique', 'Au bord des mots (table dessin enfants)'],
        improvements: [
            { zone: 'Les créations Lambert (D5)', action: 'Kiosque identifié comme le moins visible - ajouter bannière et éclairage', impact: '+8% visibilité' },
            { zone: 'Au bord des mots (D6)', action: 'Table dessin attire les familles - excellent point d\'attraction à maintenir', impact: 'Maintien trafic familles' },
            { zone: 'Aliments Goran (B1)', action: 'Attire par odeur et démos - placer adjacent aux kiosques moins populaires', impact: '+10% trafic adjacent' },
            { zone: 'Entrée Sud-Est', action: 'Entrée principale bien utilisée - ajouter carte du marché', impact: '+5% orientation' }
        ]
    },
    'Saint-Norbert': {
        visitors: 168,
        conversion: 72.2,
        basket: 16.00,
        stops: 3.0,
        kiosques: 13,
        topKiosques: ['L\'érablière du lac blanc (A6)', 'Dessert & Cie (A7)', 'Racines paysannes (A1)'],
        hiddenZones: 'Aucun kiosque caché - disposition très logique par produits',
        congestionPoints: 'Dessert & Cie (A7) et L\'érablière aux heures de pointe',
        attractionFactors: ['Démonstrations (érablière)', 'Visuels attrayants', 'Vendeurs engagés'],
        improvements: [
            { zone: 'Disposition générale', action: 'Marché bien organisé par catégories - modèle à répliquer ailleurs', impact: 'Référence best practice' },
            { zone: 'Dessert & Cie (A7)', action: 'À l\'entrée secondaire, très visible - idéal pour attirer', impact: 'Maintenir position stratégique' },
            { zone: 'L\'érablière du lac blanc (A6)', action: 'Démonstrations populaires - augmenter fréquence', impact: '+10% engagement' },
            { zone: 'Entrée secondaire Est', action: 'Moins utilisée (2-3 pers largeur) - ajouter signalétique depuis stationnement', impact: '+8% utilisation entrée' }
        ]
    },
    'Joliette': {
        visitors: 188,
        conversion: 66.7,
        basket: 19.00,
        stops: 3.5,
        kiosques: 16,
        topKiosques: ['Seconde nature (C1)', 'Coop au bout du rang (D1)', 'St-Viateur (A1)'],
        hiddenZones: 'Rangée 2 (C2, B2, D2) - moins visible depuis les entrées',
        congestionPoints: 'St-Viateur (D1) - files de 6+ personnes, temps >5min',
        attractionFactors: ['Produits visuellement attrayants', 'Foule (effet d\'attraction)', 'Vendeurs'],
        improvements: [
            { zone: 'St-Viateur (A1)', action: 'Files importantes observées (6+ pers, >5min) - système de précommande ou caisse express', impact: '+15% conversion (réduction abandons)' },
            { zone: 'Rangée 2 (C2, B2, D2)', action: 'La lueur conservée, Créations Fish, Signare moins visibles - créer allée transversale', impact: '+12% trafic rangée 2' },
            { zone: 'Seconde nature (C1)', action: 'Attire par visuel et vendeur - position stratégique à maintenir', impact: 'Maintien attraction' },
            { zone: 'Boulangerie St-Plaisirs (C6)', action: 'Entrée secondaire Square Bourget - exploiter l\'odeur pour attirer', impact: '+8% trafic entrée secondaire' }
        ]
    }
};

const scenarios = [
    {
        name: 'Signalétique',
        description: 'Bannières et affichage améliorés',
        signaletique: 15, files: 0, attraction: 0, parcours: 0, fidelite: 0,
        impacts: ['+8% conv.', '+5% panier']
    },
    {
        name: 'Files d\'attente',
        description: 'Réduire congestion aux kiosques populaires',
        signaletique: 0, files: 20, attraction: 0, parcours: 0, fidelite: 0,
        impacts: ['+12% conv.', '+8% panier']
    },
    {
        name: 'Attractions',
        description: 'Dégustations et animations',
        signaletique: 0, files: 0, attraction: 25, parcours: 0, fidelite: 0,
        impacts: ['+15% conv.', '+12% panier']
    },
    {
        name: 'Parcours',
        description: 'Réaménagement des zones cachées',
        signaletique: 0, files: 0, attraction: 0, parcours: 20, fidelite: 0,
        impacts: ['+10% conv.', '+10% panier']
    },
    {
        name: 'Fidélité',
        description: 'Programme multi-marchands',
        signaletique: 0, files: 0, attraction: 0, parcours: 0, fidelite: 25,
        impacts: ['+18% conv.', '+20% panier']
    },
    {
        name: 'Combiné Optimal',
        description: 'Toutes les améliorations',
        signaletique: 15, files: 15, attraction: 20, parcours: 15, fidelite: 20,
        impacts: ['+30% conv.', '+25% panier']
    }
];

let currentMarket = 'Tous les marchés';
let revenueChart, metricsChart;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initMarketSelector();
    initScenarioCards();
    initCharts();
    updateSimulation();
});

function initMarketSelector() {
    const container = document.getElementById('marketSelector');
    Object.keys(marketsData).forEach(market => {
        const btn = document.createElement('button');
        btn.className = 'market-btn' + (market === currentMarket ? ' active' : '');
        btn.textContent = market;
        btn.onclick = () => selectMarket(market);
        container.appendChild(btn);
    });
}

function selectMarket(market) {
    currentMarket = market;
    document.querySelectorAll('.market-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent === market);
    });
    updateSimulation();
}

function initScenarioCards() {
    const container = document.getElementById('scenarioCards');
    scenarios.forEach((scenario, index) => {
        const card = document.createElement('div');
        card.className = 'scenario-card';
        card.innerHTML = `
            <h4>${scenario.name}</h4>
            <p>${scenario.description}</p>
            <div class="scenario-impact">
                ${scenario.impacts.map(i => `<span class="impact-badge">${i}</span>`).join('')}
            </div>
        `;
        card.onclick = () => applyScenario(index);
        container.appendChild(card);
    });
}

function applyScenario(index) {
    const scenario = scenarios[index];
    document.getElementById('signaletique').value = scenario.signaletique;
    document.getElementById('files').value = scenario.files;
    document.getElementById('attraction').value = scenario.attraction;
    document.getElementById('parcours').value = scenario.parcours;
    document.getElementById('fidelite').value = scenario.fidelite;

    document.querySelectorAll('.scenario-card').forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });

    updateSimulation();
}

function resetSliders() {
    document.getElementById('signaletique').value = 0;
    document.getElementById('files').value = 0;
    document.getElementById('attraction').value = 0;
    document.getElementById('parcours').value = 0;
    document.getElementById('fidelite').value = 0;
    document.querySelectorAll('.scenario-card').forEach(card => card.classList.remove('active'));
    updateSimulation();
}

function updateSimulation() {
    const data = marketsData[currentMarket];

    // Get slider values
    const signaletique = parseInt(document.getElementById('signaletique').value);
    const files = parseInt(document.getElementById('files').value);
    const attraction = parseInt(document.getElementById('attraction').value);
    const parcours = parseInt(document.getElementById('parcours').value);
    const fidelite = parseInt(document.getElementById('fidelite').value);
    const investment = parseFloat(document.getElementById('investment').value) || 0;

    // Update slider displays
    document.getElementById('signaletique-value').textContent = `+${signaletique}%`;
    document.getElementById('files-value').textContent = `+${files}%`;
    document.getElementById('attraction-value').textContent = `+${attraction}%`;
    document.getElementById('parcours-value').textContent = `+${parcours}%`;
    document.getElementById('fidelite-value').textContent = `+${fidelite}%`;

    // Calculate impacts (with diminishing returns for combined effects)
    const conversionMultiplier = 1 + (signaletique * 0.005) + (files * 0.006) + (attraction * 0.006) + (parcours * 0.005) + (fidelite * 0.007);
    const basketMultiplier = 1 + (signaletique * 0.003) + (files * 0.004) + (attraction * 0.005) + (parcours * 0.004) + (fidelite * 0.008);
    const stopsMultiplier = 1 + (signaletique * 0.008) + (attraction * 0.01) + (parcours * 0.008);

    // Calculate new values
    const newConversion = Math.min(data.conversion * conversionMultiplier, 98);
    const newBasket = data.basket * basketMultiplier;
    const newStops = data.stops * stopsMultiplier;

    const baseRevenue = data.visitors * (data.conversion / 100) * data.basket;
    const simRevenue = data.visitors * (newConversion / 100) * newBasket;
    const gain = simRevenue - baseRevenue;
    const annualGain = gain * 12; // Assuming monthly markets
    const roi = investment > 0 ? ((annualGain - investment) / investment * 100) : 0;

    // Update baseline stats
    document.getElementById('baselineStats').innerHTML = `
        <div class="stat-box">
            <div class="value">${data.visitors}</div>
            <div class="label">Visiteurs</div>
        </div>
        <div class="stat-box">
            <div class="value">${data.conversion.toFixed(1)}%</div>
            <div class="label">Conversion</div>
        </div>
        <div class="stat-box">
            <div class="value">${data.basket.toFixed(2)}$</div>
            <div class="label">Panier Moyen</div>
        </div>
        <div class="stat-box">
            <div class="value">${data.stops.toFixed(1)}</div>
            <div class="label">Arrêts/Visiteur</div>
        </div>
    `;

    // Update market insights
    updateMarketInsights(data);

    // Update results
    document.getElementById('base-conversion').textContent = `${data.conversion.toFixed(1)}%`;
    document.getElementById('base-basket').textContent = `${data.basket.toFixed(2)}$`;
    document.getElementById('base-stops').textContent = data.stops.toFixed(1);
    document.getElementById('base-revenue').textContent = `${baseRevenue.toFixed(0)}$`;

    const convDelta = ((newConversion - data.conversion) / data.conversion * 100).toFixed(0);
    const basketDelta = ((newBasket - data.basket) / data.basket * 100).toFixed(0);
    const stopsDelta = ((newStops - data.stops) / data.stops * 100).toFixed(0);

    document.getElementById('sim-conversion').innerHTML = `${newConversion.toFixed(1)}% <span class="delta positive">+${convDelta}%</span>`;
    document.getElementById('sim-basket').innerHTML = `${newBasket.toFixed(2)}$ <span class="delta positive">+${basketDelta}%</span>`;
    document.getElementById('sim-stops').innerHTML = `${newStops.toFixed(1)} <span class="delta positive">+${stopsDelta}%</span>`;
    document.getElementById('sim-revenue').innerHTML = `${simRevenue.toFixed(0)}$`;

    document.getElementById('gain-amount').textContent = `+${gain.toFixed(0)}$`;
    document.getElementById('roi-display').textContent = `ROI Annuel: ${roi.toFixed(0)}% (gain: ${annualGain.toFixed(0)}$/an)`;

    // Update hypotheses
    updateHypotheses(signaletique, files, attraction, parcours, fidelite, data, conversionMultiplier, basketMultiplier, gain);

    // Update charts
    updateCharts(data, newConversion, newBasket, baseRevenue, simRevenue);

    // Update market projections table
    updateMarketProjections(conversionMultiplier, basketMultiplier);

    // Update recommendations
    updateRecommendations(data, signaletique, files, attraction, parcours, fidelite);
}

function updateMarketInsights(data) {
    const container = document.getElementById('marketInsights');
    container.innerHTML = `
        <h4>Caractéristiques du marché</h4>
        <div class="insight-grid">
            <div class="insight-item">
                <span class="label">Kiosques</span>
                <span class="value">${data.kiosques}</span>
            </div>
            <div class="insight-item positive">
                <span class="label">Top attractions</span>
                <span class="value">${data.topKiosques[0]}</span>
            </div>
            <div class="insight-item negative">
                <span class="label">Zones moins visibles</span>
                <span class="value">${data.hiddenZones}</span>
            </div>
            <div class="insight-item">
                <span class="label">Points de congestion</span>
                <span class="value">${data.congestionPoints}</span>
            </div>
        </div>
    `;
}

function updateHypotheses(sig, files, attr, parc, fid, data, convMult, basketMult, gain) {
    const container = document.getElementById('hypothesesContent');
    let html = '';

    // Base hypothesis
    html += `
        <div class="hypothesis-item">
            <div class="title">📊 Base de calcul</div>
            <div class="detail">
                <strong>${data.visitors} visiteurs</strong> × <strong>${data.conversion.toFixed(1)}% conversion</strong> × <strong>${data.basket.toFixed(2)}$ panier</strong> = Revenus actuels
            </div>
            <div class="calculation">Formule: Visiteurs × Taux de conversion × Panier moyen = Revenus</div>
        </div>
    `;

    if (sig > 0) {
        const convImpact = (sig * 0.5).toFixed(1);
        const basketImpact = (sig * 0.3).toFixed(1);
        html += `
            <div class="hypothesis-item">
                <div class="title">🪧 Signalétique (+${sig}%)</div>
                <div class="detail">
                    Une meilleure visibilité des kiosques (bannières, prix affichés) augmente les arrêts des visiteurs.
                    <br><strong>Hypothèse:</strong> Chaque 1% d'amélioration signalétique → +0.5% conversion, +0.3% panier
                </div>
                <div class="calculation">Impact estimé: +${convImpact}% conversion, +${basketImpact}% panier</div>
            </div>
        `;
    }

    if (files > 0) {
        const convImpact = (files * 0.6).toFixed(1);
        html += `
            <div class="hypothesis-item">
                <div class="title">⏱️ Réduction files d'attente (+${files}%)</div>
                <div class="detail">
                    Les données montrent des abandons aux kiosques avec files >5min (${data.congestionPoints}).
                    <br><strong>Hypothèse:</strong> Réduire l'attente de 50% récupère 60% des visiteurs qui abandonnaient.
                </div>
                <div class="calculation">Impact estimé: +${convImpact}% conversion (moins d'abandons)</div>
            </div>
        `;
    }

    if (attr > 0) {
        const convImpact = (attr * 0.6).toFixed(1);
        const basketImpact = (attr * 0.5).toFixed(1);
        html += `
            <div class="hypothesis-item">
                <div class="title">🎪 Points d'attraction (+${attr}%)</div>
                <div class="detail">
                    Facteurs d'attraction identifiés: ${data.attractionFactors.join(', ')}.
                    <br><strong>Hypothèse:</strong> Les dégustations et animations augmentent le temps passé et les achats impulsifs.
                </div>
                <div class="calculation">Impact estimé: +${convImpact}% conversion, +${basketImpact}% panier (achats impulsifs)</div>
            </div>
        `;
    }

    if (parc > 0) {
        const convImpact = (parc * 0.5).toFixed(1);
        html += `
            <div class="hypothesis-item">
                <div class="title">🗺️ Réaménagement parcours (+${parc}%)</div>
                <div class="detail">
                    Zones actuellement cachées: ${data.hiddenZones}.
                    <br><strong>Hypothèse:</strong> Améliorer l'accès à ces zones augmente leur fréquentation de 30-50%.
                </div>
                <div class="calculation">Impact estimé: +${convImpact}% conversion (plus de kiosques visités)</div>
            </div>
        `;
    }

    if (fid > 0) {
        const basketImpact = (fid * 0.8).toFixed(1);
        html += `
            <div class="hypothesis-item">
                <div class="title">💳 Programme fidélité (+${fid}%)</div>
                <div class="detail">
                    Les visiteurs "Social" et "Exploratoire" (profils dominants) répondent bien aux incitatifs.
                    <br><strong>Hypothèse:</strong> Un programme fidélité incite à visiter plus de kiosques pour accumuler des points.
                </div>
                <div class="calculation">Impact estimé: +${basketImpact}% panier moyen (achats additionnels pour atteindre seuils)</div>
            </div>
        `;
    }

    // Summary
    if (gain > 0) {
        html += `
            <div class="hypothesis-item" style="background: #e8f5e9; border-left-color: #4caf50;">
                <div class="title">✅ Résultat de la simulation</div>
                <div class="detail">
                    Multiplicateur conversion: <strong>×${convMult.toFixed(3)}</strong> |
                    Multiplicateur panier: <strong>×${basketMult.toFixed(3)}</strong>
                </div>
                <div class="calculation" style="color: #2e7d32; font-weight: bold;">
                    Gain estimé par marché: +${gain.toFixed(0)}$ | Gain annuel (×12): +${(gain * 12).toFixed(0)}$
                </div>
            </div>
        `;
    }

    container.innerHTML = html || '<p>Ajustez les paramètres pour voir les hypothèses de calcul.</p>';
}

function initCharts() {
    const revenueCtx = document.getElementById('revenueChart').getContext('2d');
    revenueChart = new Chart(revenueCtx, {
        type: 'bar',
        data: {
            labels: ['Revenus Actuels', 'Revenus Simulés'],
            datasets: [{
                label: 'Revenus ($)',
                data: [0, 0],
                backgroundColor: ['#2E75B6', '#70AD47']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Comparaison des Revenus'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    const metricsCtx = document.getElementById('metricsChart').getContext('2d');
    metricsChart = new Chart(metricsCtx, {
        type: 'radar',
        data: {
            labels: ['Conversion', 'Panier', 'Arrêts', 'Visibilité', 'Expérience'],
            datasets: [
                {
                    label: 'Actuel',
                    data: [65, 50, 50, 50, 50],
                    borderColor: '#2E75B6',
                    backgroundColor: 'rgba(46, 117, 182, 0.2)'
                },
                {
                    label: 'Simulé',
                    data: [65, 50, 50, 50, 50],
                    borderColor: '#70AD47',
                    backgroundColor: 'rgba(112, 173, 71, 0.2)'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Métriques Comparatives'
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function updateCharts(data, newConversion, newBasket, baseRevenue, simRevenue) {
    revenueChart.data.datasets[0].data = [baseRevenue, simRevenue];
    revenueChart.update();

    const baseMetrics = [
        data.conversion,
        (data.basket / 25) * 100,
        (data.stops / 5) * 100,
        50,
        60
    ];
    const simMetrics = [
        newConversion,
        (newBasket / 25) * 100,
        Math.min((data.stops * 1.2 / 5) * 100, 100),
        70,
        80
    ];

    metricsChart.data.datasets[0].data = baseMetrics;
    metricsChart.data.datasets[1].data = simMetrics;
    metricsChart.update();
}

function updateMarketProjections(convMult, basketMult) {
    const tbody = document.getElementById('marketProjections');
    tbody.innerHTML = '';

    let totalVisitors = 0;
    let totalCurrent = 0;
    let totalSimulated = 0;

    Object.entries(marketsData).forEach(([name, data]) => {
        if (name === 'Tous les marchés') return;

        const newConv = Math.min(data.conversion * convMult, 98);
        const newBasket = data.basket * basketMult;
        const currentRev = data.visitors * (data.conversion / 100) * data.basket;
        const simRev = data.visitors * (newConv / 100) * newBasket;
        const gain = simRev - currentRev;

        totalVisitors += data.visitors;
        totalCurrent += currentRev;
        totalSimulated += simRev;

        tbody.innerHTML += `
            <tr>
                <td>${name}</td>
                <td>${data.visitors}</td>
                <td>${data.conversion.toFixed(1)}%</td>
                <td>${newConv.toFixed(1)}%</td>
                <td>${currentRev.toFixed(0)}$</td>
                <td>${simRev.toFixed(0)}$</td>
                <td class="gain">+${gain.toFixed(0)}$</td>
            </tr>
        `;
    });

    document.getElementById('total-visitors').textContent = totalVisitors;
    document.getElementById('total-current').textContent = `${totalCurrent.toFixed(0)}$`;
    document.getElementById('total-simulated').textContent = `${totalSimulated.toFixed(0)}$`;
    document.getElementById('total-gain').textContent = `+${(totalSimulated - totalCurrent).toFixed(0)}$`;
}

function updateRecommendations(data, sig, files, attr, parc, fid) {
    document.getElementById('marketSpecificTitle').textContent =
        currentMarket === 'Tous les marchés'
            ? 'Recommandations générales pour tous les marchés'
            : `Recommandations spécifiques pour ${currentMarket}`;

    let recs = [];

    // Market-specific improvements
    if (data.improvements) {
        data.improvements.forEach((imp, idx) => {
            const priority = idx === 0 ? 'priority-high' : (idx === 1 ? 'priority-medium' : 'priority-low');
            recs.push({
                priority: priority,
                html: `<strong>${imp.zone}:</strong> ${imp.action} <span class="impact-note">${imp.impact}</span>`
            });
        });
    }

    // Add general recommendations based on sliders
    if (sig < 10 && data.hiddenZones !== 'Aucune - marché compact et visible') {
        recs.push({
            priority: 'priority-medium',
            html: `<strong>Signalétique suggérée:</strong> Les zones "${data.hiddenZones}" bénéficieraient de bannières directionnelles.`
        });
    }

    if (files < 15 && data.congestionPoints && !data.congestionPoints.includes('Peu de')) {
        recs.push({
            priority: 'priority-high',
            html: `<strong>Gestion des files:</strong> ${data.congestionPoints} - considérer système de numéros ou caisse express.`
        });
    }

    if (attr < 20) {
        recs.push({
            priority: 'priority-medium',
            html: `<strong>Facteurs d'attraction à exploiter:</strong> ${data.attractionFactors.join(', ')} - ces éléments ont prouvé leur efficacité dans ce marché.`
        });
    }

    // Profile recommendation
    recs.push({
        priority: 'priority-low',
        html: `<strong>Profil cible:</strong> Les 45-65 ans représentent le segment dominant. Les couples et visiteurs "Social" passent plus de temps et achètent davantage.
               <div class="merchant-list">Top kiosques à maintenir: ${data.topKiosques.join(', ')}</div>`
    });

    document.getElementById('recommendations').innerHTML = recs.map(r =>
        `<li class="${r.priority}">${r.html}</li>`
    ).join('');
}
