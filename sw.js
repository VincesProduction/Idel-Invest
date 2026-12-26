// Service worker : le jeu s'ouvre sans connexion. La page vient d'internet quand c'est possible
// (mises à jour), sinon du cache ; les images viennent du cache dès la 2e fois.
const CACHE = "trading-idle-b70bdb0ba3";
const FILES = ["./", "manifest.webmanifest", "icone-192.png", "images/casino/feutre.webp", "images/casino/roue.webp", "images/casino/slot_cadre.webp", "images/fonds/room_bureau_depart.webp", "images/fonds/room_bureau_londres.webp", "images/fonds/room_bureau_tokyo.webp", "images/icones/actions_croissance.webp", "images/icones/actions_dividendes.webp", "images/icones/agence_escorte.webp", "images/icones/agence_promotion.webp", "images/icones/algo_scalping.webp", "images/icones/aquarium.webp", "images/icones/assistant_perso.webp", "images/icones/assistant_virtuel.webp", "images/icones/assurance_vie.webp", "images/icones/banque_investissement.webp", "images/icones/bibliotheque_finance.webp", "images/icones/bibliotheque_privee.webp", "images/icones/boom.webp", "images/icones/bot_trading_ameliore.webp", "images/icones/bureau_bois.webp", "images/icones/cabanon.webp", "images/icones/cable_fibre.webp", "images/icones/cadre_diplome.webp", "images/icones/cafe_serre.webp", "images/icones/cafe_voisin.webp", "images/icones/cafetiere.webp", "images/icones/cagnotte_familiale.webp", "images/icones/capital_risque.webp", "images/icones/carnet_adresses.webp", "images/icones/casque_antibruit.webp", "images/icones/centre_commercial.webp", "images/icones/chaise_ergonomique.webp", "images/icones/chef_chantier.webp", "images/icones/clavier_mecanique.webp", "images/icones/climatisation.webp", "images/icones/club_golf.webp", "images/icones/club_prive.webp", "images/icones/club_quartier.webp", "images/icones/coach_trading.webp", "images/icones/coffre_fort.webp", "images/icones/compte_epargne.webp", "images/icones/compte_offshore.webp", "images/icones/conference_bourse.webp", "images/icones/conseil_administration.webp", "images/icones/conseiller_eco.webp", "images/icones/contrebande_luxe.webp", "images/icones/cours_du_soir.webp", "images/icones/cours_en_ligne.webp", "images/icones/coworking.webp", "images/icones/crowdfunding.webp", "images/icones/crypto_en_gestion.webp", "images/icones/dejeuners_affaires.webp", "images/icones/derives_complexes.webp", "images/icones/diner_legende.webp", "images/icones/directeur_fonds.webp", "images/icones/donnees_premium.webp", "images/icones/double_ecran.webp", "images/icones/ecran_cotations.webp", "images/icones/ecran_supplementaire.webp", "images/icones/entreprises_detenues.webp", "images/icones/equipe_analystes.webp", "images/icones/etf_sectoriels.webp", "images/icones/etf_simple.webp", "images/icones/evt_bce.webp", "images/icones/evt_boe.webp", "images/icones/evt_boj.webp", "images/icones/evt_brume.webp", "images/icones/evt_dax_alerte.webp", "images/icones/evt_dax_record.webp", "images/icones/evt_fed.webp", "images/icones/evt_fonds_souverain.webp", "images/icones/evt_hk_ipo.webp", "images/icones/evt_livre_chute.webp", "images/icones/evt_mas.webp", "images/icones/evt_nikkei_krach.webp", "images/icones/evt_pboc.webp", "images/icones/evt_petrole.webp", "images/icones/evt_plan_relance.webp", "images/icones/evt_regulateur.webp", "images/icones/evt_salon_luxe.webp", "images/icones/evt_stock_connect.webp", "images/icones/evt_tempete_sable.webp", "images/icones/evt_typhon.webp", "images/icones/evt_wallst_krach.webp", "images/icones/fauteuil_direction.webp", "images/icones/fondation_heritage.webp", "images/icones/fonds_diversifies.webp", "images/icones/fonds_indiciels.webp", "images/icones/fonds_monetaire.webp", "images/icones/fonds_opportunite.webp", "images/icones/fonds_souverain.webp", "images/icones/fonds_thematiques.webp", "images/icones/forex_automatise.webp", "images/icones/forum_investisseurs.webp", "images/icones/frenzy.webp", "images/icones/gala_charite.webp", "images/icones/garde_robe_costumes.webp", "images/icones/gerant_portefeuille.webp", "images/icones/gestion_sous_mandat.webp", "images/icones/globe_terrestre.webp", "images/icones/golden.webp", "images/icones/gratte_ciel.webp", "images/icones/hedge_fund.webp", "images/icones/horloge_marche.webp", "images/icones/hotel.webp", "images/icones/immeuble.webp", "images/icones/immobilier_commercial.webp", "images/icones/immobilier_locatif.webp", "images/icones/importation.webp", "images/icones/imprimante.webp", "images/icones/informateur.webp", "images/icones/infrastructures.webp", "images/icones/investisseur_debutant.webp", "images/icones/jackpot.webp", "images/icones/jeton.webp", "images/icones/keyboard.webp", "images/icones/labo_clandestin.webp", "images/icones/lampe_bureau.webp", "images/icones/livret_jeune.webp", "images/icones/machine_cafe_pro.webp", "images/icones/maison.webp", "images/icones/marche_noir.webp", "images/icones/matieres_premieres_inv.webp", "images/icones/medaille_argent.webp", "images/icones/medaille_bronze.webp", "images/icones/medaille_diamant.webp", "images/icones/medaille_or.webp", "images/icones/medaille_platine.webp", "images/icones/mentor_retraite.webp", "images/icones/micro_bot_trading.webp", "images/icones/mur_graphiques.webp", "images/icones/newsletter_courtier.webp", "images/icones/notaire.webp", "images/icones/obligations_convertibles.webp", "images/icones/obligations_entreprise.webp", "images/icones/obligations_etat.webp", "images/icones/options_simples.webp", "images/icones/ordinateur_portable.webp", "images/icones/paris_clandestins.webp", "images/icones/parrainage_bancaire.webp", "images/icones/petits_jobs_ete.webp", "images/icones/plan_epargne_mensuel.webp", "images/icones/plans_architecte.webp", "images/icones/plante_verte.webp", "images/icones/portefeuille_essai.webp", "images/icones/portefeuille_international.webp", "images/icones/presse_eco.webp", "images/icones/pret_entre_particuliers.webp", "images/icones/private_equity.webp", "images/icones/pub_en_ligne.webp", "images/icones/quartier_affaires.webp", "images/icones/rachat_entreprises.webp", "images/icones/radio_financiere.webp", "images/icones/rang_argent.webp", "images/icones/rang_bronze.webp", "images/icones/rang_diamant.webp", "images/icones/rang_or.webp", "images/icones/reseau_revente.webp", "images/icones/reseau_salons.webp", "images/icones/residence_luxe.webp", "images/icones/robot_turbo.webp", "images/icones/salle_reunion.webp", "images/icones/savings.webp", "images/icones/scpi.webp", "images/icones/seminaire_elite.webp", "images/icones/serveur_calcul.webp", "images/icones/slot_bell.webp", "images/icones/slot_cherry.webp", "images/icones/slot_diamond.webp", "images/icones/slot_lemon.webp", "images/icones/slot_seven.webp", "images/icones/slot_star.webp", "images/icones/stagiaire_bourse.webp", "images/icones/summer_job.webp", "images/icones/tableau_blanc.webp", "images/icones/tableau_maitre.webp", "images/icones/talent_diplomat.webp", "images/icones/talent_heir.webp", "images/icones/talent_investor.webp", "images/icones/talent_trader.webp", "images/icones/telephone_pro.webp", "images/icones/terminal_bourse.webp", "images/icones/tip.webp", "images/icones/tirelire_interets.webp", "images/icones/tour_bureaux.webp", "images/icones/trader_junior.webp", "images/icones/trader_senior.webp", "images/icones/trading_swing.webp", "images/icones/trois_bots_parallele.webp", "images/icones/veille_strategique.webp", "images/icones/vente_occasion.webp", "images/icones/villa.webp", "images/icones/ville.webp", "images/icones/voyage_affaires.webp"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  const clean = async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith("trading-idle-") && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  };
  event.waitUntil(clean());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  event.respondWith(request.mode === "navigate" ? networkFirst(request) : cacheFirst(request));
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put("./", response.clone());
    return response;
  } catch {
    return (await cache.match("./")) ?? Response.error();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.status === 200) cache.put(request, response.clone());
  return response;
}
