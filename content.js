// Contenu des pages d'information (texte simple, aucun HTML venant de l'extérieur).
window.INFOS = {
  urgences: {
    title: 'Quand consulter ?',
    intro: 'Les signes qui doivent vous faire consulter, et en combien de temps.',
    blocks: [
      { t: 'legend' },
      { t: 'sym', kind: 'red', title: 'Urgences tout de suite', items: [
        ['Des éclairs lumineux, des « mouches » qui apparaissent d\'un coup, un voile devant l\'œil'],
        ['Un œil rouge très douloureux, une vue floue avec des halos, mal de tête, nausées'],
        ['La vue qui baisse ou disparaît d\'un coup, une vision double soudaine'],
        ['Un choc ou un produit chimique dans l\'œil', 'Rincez abondamment à l\'eau, puis allez aux urgences.']
      ], foot: 'Appelez le 15 ou le 112, ou allez aux urgences ophtalmologiques.' },
      { t: 'sym', kind: 'warn', title: 'Consulter rapidement', items: [
        ['Les lignes droites paraissent tordues, une tache sombre au centre de la vue'],
        ['Un œil rouge, douloureux ou gêné par la lumière quand on porte des lentilles', 'Retirez vos lentilles et consultez le jour même.'],
        ['Une baisse de la vue quand on est diabétique']
      ], foot: 'Appelez votre ophtalmologue et précisez que c\'est urgent.' },
      { t: 'sym', kind: 'ok', title: 'Rendez-vous classique', items: [
        ['La vue qui baisse doucement, comme un voile qui s\'installe'],
        ['Des « mouches volantes » présentes depuis longtemps, qui ne changent pas'],
        ['Des images déformées ou doubles chez un adolescent ou un jeune adulte'],
        ['Une petite boule sous la paupière'],
        ['Une petite peau qui avance depuis le coin de l\'œil'],
        ['Un œil rouge qui gratte, pique ou colle, sans douleur forte ni baisse de vue', 'Médecin généraliste ou pharmacien.']
      ], foot: 'Prenez rendez-vous chez l\'ophtalmologue, sauf mention contraire.' },
      { t: 'note', kind: 'soft', text: 'Aucun signe ne prévient d\'un glaucome chronique : à partir de 40 ans, ou s\'il y a des cas dans votre famille, faites contrôler la pression de vos yeux régulièrement.' },
      { t: 'small', text: 'Ces repères aident à s\'orienter, ils ne remplacent pas un avis médical. En cas de doute, consultez.' },
      { t: 'link', go: 'patho', text: 'Santé des yeux : les maladies fréquentes expliquées' }
    ]
  },
  patho: {
    title: 'Santé des yeux',
    intro: 'Les maladies des yeux les plus fréquentes, expliquées simplement.',
    blocks: [
      { t: 'h2', text: 'Avec l\'âge' },
      { t: 'card', title: 'Cataracte', lines: ['Le cristallin, la lentille naturelle de l\'œil, devient opaque avec l\'âge.', 'Signes : la vue baisse et se voile peu à peu, les couleurs ternissent, on est ébloui. Parfois une vision double en cachant un œil.', 'Elle peut aussi arriver plus tôt. Dès la naissance, on parle de cataracte congénitale : elle a plusieurs causes possibles, dont la prise de corticoïdes par la maman pendant la grossesse. L\'enfant ne peut pas recevoir d\'implant tout de suite : il faut attendre que son œil soit plus mature. En attendant, des lunettes ou des lentilles adaptées corrigent sa vue.', 'Vers 40 ans environ, elle peut toucher les personnes exposées à de fortes pressions (pilotes de chasse, astronautes, plongeurs), aux UV sans protection ou au grand froid, ou qui prennent certains médicaments comme les corticoïdes.', 'Elle se soigne par une opération courante, qui remplace le cristallin par un implant.'], link: ['cataracte', 'L\'opération de la cataracte'] },
      { t: 'card', title: 'DMLA (dégénérescence maculaire liée à l\'âge)', lines: ['Le centre de la rétine, la macula, s\'abîme. Elle touche surtout après 50 ans.', 'Signes : les lignes droites paraissent tordues, la vue baisse, une tache sombre apparaît au centre.', 'Deux facteurs comptent beaucoup : le tabac, qui augmente nettement le risque, et l\'hérédité. Si un de vos parents a eu une DMLA, faites surveiller vos yeux régulièrement.', 'Si les lignes se déforment d\'un coup : consultez rapidement.'] },
      { t: 'card', title: 'Glaucome chronique', lines: ['Le nerf optique s\'abîme lentement, souvent à cause d\'une pression trop forte dans l\'œil.', 'Signes : aucun au début. Le champ de vision se réduit peu à peu, sans douleur.', 'D\'où l\'intérêt d\'un contrôle régulier à partir de 40 ans, surtout s\'il y a des cas dans la famille.'] },
      { t: 'h2', text: 'Liées à une autre maladie ou à la forme de l\'œil' },
      { t: 'card', title: 'Rétinopathie diabétique', lines: ['Le diabète abîme les petits vaisseaux de la rétine.', 'Signes : vision trouble, taches noires, baisse de la vue et du champ de vision.', 'Un fond d\'œil régulier est recommandé quand on est diabétique.'] },
      { t: 'card', title: 'Kératocône', lines: ['La cornée s\'amincit et se déforme en pointe, souvent dès l\'adolescence.', 'Signes : baisse de la vue, images déformées, vision double en cachant un œil.', 'Des lentilles spéciales permettent souvent de bien voir. La Sécurité sociale peut alors les rembourser.'] },
      { t: 'card', title: 'Décollement de rétine', lines: ['La rétine se déchire ou se décolle du fond de l\'œil. C\'est plus fréquent chez les myopes ou après un choc.', 'Signes : éclairs lumineux, « mouches » qui apparaissent d\'un coup, voile devant l\'œil.', 'C\'est une urgence : consultez tout de suite.'] },
      { t: 'card', title: 'Crise de glaucome aigu', lines: ['La pression dans l\'œil monte brutalement.', 'Signes : œil rouge très douloureux, vue floue avec des halos, mal de tête, nausées.', 'C\'est une urgence : consultez tout de suite.'] },
      { t: 'h2', text: 'Fréquentes et le plus souvent bénignes' },
      { t: 'card', title: 'Conjonctivite', lines: ['Inflammation de la conjonctive, la fine peau qui recouvre le blanc de l\'œil. Elle peut être virale, bactérienne ou allergique.', 'Signes : œil rouge et irrité, brûlures, yeux qui collent.', 'Médecin généraliste ou pharmacien. Si l\'œil est très douloureux ou si la vue baisse : ophtalmologue.'] },
      { t: 'card', title: 'Chalazion', lines: ['Une petite glande de la paupière se bouche, s\'enflamme et forme un petit kyste.', 'Signes : une boule sous la paupière, parfois rouge et sensible.'] },
      { t: 'card', title: 'Ptérygion', lines: ['Une petite peau triangulaire pousse depuis le coin de l\'œil vers la cornée, souvent favorisée par le soleil.', 'Signes : gêne, œil rouge, puis gêne visuelle s\'il avance sur la cornée.'] },
      { t: 'card', title: 'Corps flottants (myodésopsies)', lines: ['De petites opacités flottent dans le gel de l\'œil. Sans gravité.', 'Signes : des « mouches volantes » qui suivent le regard, plus visibles sur un fond clair.', 'Si elles apparaissent d\'un coup, avec des éclairs : urgences.'] },
      { t: 'small', text: 'Ces informations aident à comprendre, elles ne remplacent pas un avis médical.' },
      { t: 'link', go: 'grossesse', text: 'Grossesse : pourquoi la vue peut changer' },
      { t: 'link', go: 'urgences', text: 'Quand consulter ? Les signes à surveiller' }
    ]
  },
  vue: {
    title: 'Lire son ordonnance',
    blocks: [
      { t: 'h2', text: 'Lire son ordonnance, en simple' },
      { t: 'card', lines: ['OD = œil droit, OG = œil gauche. Les chiffres sont en dioptries : plus ils sont loin de zéro, plus la correction est forte.'] },
      { t: 'card', title: 'Myopie', lines: ['Vous voyez flou de loin, net de près.', 'Sur l\'ordonnance : un chiffre négatif, ex. −2,00'], link: ['freination', 'Enfant myope ? Les verres de freination'] },
      { t: 'card', title: 'Hypermétropie', lines: ['Vos yeux forcent pour voir net, surtout de près : fatigue, maux de tête.', 'Sur l\'ordonnance : un chiffre positif, ex. +1,50'] },
      { t: 'card', title: 'Astigmatisme', lines: ['La vue est un peu déformée ou floue, de loin comme de près.', 'Sur l\'ordonnance : un chiffre entre parenthèses et un angle, ex. (−0,75) 90°'] },
      { t: 'card', title: 'Presbytie', lines: ['Avec l\'âge, souvent vers 45 ans, lire de près devient difficile : on tend le bras.', 'Sur l\'ordonnance : une addition, ex. Add +2,00'] },
      { t: 'note', kind: 'soft', text: 'Exemple complet : OD −1,25 (−0,50) 180° Add +2,00 = œil droit un peu myope, léger astigmatisme, et presbyte.' }
    ]
  },
  traitements: {
    title: 'Les traitements de verres',
    intro: 'Ils protègent vos verres et améliorent votre confort. Ce sont eux, avec l\'amincissement, qui font varier le prix d\'une gamme à l\'autre.',
    blocks: [
      { t: 'card', title: 'Durci', badge: 'Inclus en 100 % Santé', lines: ['Une couche qui protège le verre des rayures du quotidien.'], plus: ['Verres qui restent nets plus longtemps.'], moins: ['Ne rend pas le verre inrayable.'] },
      { t: 'card', title: 'Antireflet', badge: 'Inclus en 100 % Santé', lines: ['Supprime les reflets sur le verre, pour vous comme pour les gens en face.'], plus: ['Vision plus nette, moins d\'éblouissement la nuit et sur écran.'], moins: ['Version simple : les traces et la poussière se voient vite.'] },
      { t: 'card', title: 'Antireflet haut de gamme', lines: ['L\'antireflet, plus des couches anti-poussière, anti-traces de doigts, anti-pluie et anti-buée, anti-UV.'], plus: ['Verres beaucoup plus faciles à nettoyer.'], moins: ['Plus cher : en panier libre uniquement.'] },
      { t: 'card', title: 'Filtre lumière bleue dans la masse', lines: ['Le filtre est dans la matière du verre.'], plus: ['Pas de reflet coloré, ne s\'use pas.'], moins: ['Légère teinte jaune possible, souvent plus cher.'] },
      { t: 'card', title: 'Filtre lumière bleue en surface', lines: ['Une couche ajoutée sur le verre, qui renvoie une partie de la lumière bleue.'], plus: ['Verre bien clair, souvent moins cher.'], moins: ['Reflet bleuté visible, peut s\'abîmer avec le temps.'] },
      { t: 'small', text: 'Votre opticien vous aide à choisir les traitements utiles selon votre usage (écrans, conduite de nuit, sport…).' }
    ]
  },
  solaires: {
    title: 'Seconde paire et solaires',
    intro: 'Une seconde paire de soleil à votre vue ? Voici les options qu\'on vous proposera en magasin.',
    blocks: [
      { t: 'card', title: 'Teinte classique', lines: ['Plus la catégorie est élevée, plus le verre est foncé : la catégorie 3 convient à la plupart des usages. La catégorie 4 est interdite pour conduire.'], plus: ['Simple, efficace, le moins cher.'], moins: ['N\'enlève pas les reflets éblouissants.'] },
      { t: 'card', title: 'Polarisé', lines: ['Un filtre bloque les reflets éblouissants de l\'eau, de la route mouillée ou de la neige, comme un store qui ne laisse passer que la lumière utile.'], plus: ['Idéal pour conduire, la mer, la montagne.'], moins: ['Certains écrans peuvent paraître noirs selon l\'angle. Plus cher.'] },
      { t: 'card', title: 'Miroité', lines: ['Un effet miroir sur l\'avant du verre renvoie une partie de la lumière.'], plus: ['Look tendance, confort en très forte lumière.'], moins: ['Les traces se voient, la couche peut se rayer.'] },
      { t: 'card', title: 'Antireflet face interne', lines: ['Supprime les reflets de la lumière qui arrive de derrière vous et se reflète à l\'intérieur du verre.'], plus: ['Recommandé pour les fortes corrections.'], moins: ['Option en supplément.'] },
      { t: 'note', kind: 'soft', text: 'Sans mention médicale sur l\'ordonnance, la paire solaire n\'est pas remboursée. Le tout-en-un : les verres photochromiques, pris en charge comme des verres correcteurs.' }
    ]
  },
  freination: {
    title: 'Les verres de freination de la myopie',
    intro: 'Chez l\'enfant, la myopie augmente souvent chaque année. Des verres spéciaux existent pour ralentir cette évolution.',
    blocks: [
      { t: 'card', title: 'Comment ça marche ?', lines: ['Le centre du verre corrige la vue normalement. Le tour du verre envoie un signal à l\'œil qui l\'aide à moins s\'allonger, et donc la myopie à moins augmenter.'] },
      { t: 'card', title: 'Pour qui ?', lines: ['Les enfants et adolescents myopes dont la myopie évolue. C\'est l\'ophtalmologue qui décide si c\'est adapté.'] },
      { t: 'card', title: 'Pour que ça marche', check: ['Porter les lunettes toute la journée, tous les jours.', 'Un suivi régulier chez l\'ophtalmologue, souvent tous les 6 mois.', 'Du temps dehors, à la lumière du jour, chaque jour.', 'Des pauses pendant les écrans et la lecture de près.'] },
      { t: 'card', title: 'Remboursement par la Sécurité sociale', lines: ['Depuis juin 2025, la Sécu rembourse une partie du prix de certains verres de freination si toutes ces conditions sont réunies :'], check: ['L\'enfant a entre 5 ans et moins de 16 ans.', 'Sa myopie est forte (−6 ou plus) ou évolue vite (environ −0,50 par an).', 'Les verres sont prescrits par un ophtalmologiste.', 'Le modèle fait partie de ceux remboursés : votre opticien vous le confirme sur le devis.'] },
      { t: 'note', kind: 'beige', text: 'Les premières semaines : évitez de les porter pour le sport, le vélo, la trottinette et dans les escaliers, le temps de s\'habituer.' }
    ]
  },
  conseils: {
    title: 'Prendre soin de ses yeux',
    blocks: [
      { t: 'h2', text: 'Enfants : limiter ou retarder la myopie' },
      { t: 'card', title: 'Jouer dehors, à la lumière du jour', lines: ['La lumière naturelle aide l\'œil à grandir correctement et limite le risque de myopie. L\'idéal : environ 2 heures dehors par jour.'] },
      { t: 'card', title: 'Limiter les écrans', lines: ['Regarder longtemps de près oblige l\'œil à travailler sur une courte distance, ce qui favorise la myopie. Faites faire des pauses.'] },
      { t: 'card', title: 'Surveiller les poussées de croissance', lines: ['La myopie peut évoluer plus vite quand l\'enfant grandit beaucoup : un contrôle régulier permet de réagir à temps.'] },
      { t: 'h2', text: 'Adultes : la règle des 20-20-20' },
      { t: 'note', kind: 'soft', text: 'Toutes les 20 minutes, regardez à au moins 6 mètres (20 pieds) pendant 20 secondes. Vos yeux se reposent, surtout lors d\'un travail prolongé sur écran.' },
      { t: 'card', title: 'Bien installer son poste', check: ['Écran à une distance d\'un bras tendu, le haut au niveau des yeux.', 'Lumière douce, sans fenêtre dans le dos ni en face de l\'écran.', 'Pensez à cligner des yeux : devant un écran, on cligne beaucoup moins.'] }
    ]
  },
  devis: {
    title: 'Comprendre et comparer un devis',
    blocks: [
      { t: 'note', kind: 'soft', text: 'L\'opticien doit vous remettre un devis écrit avant l\'achat. Ce devis contient toujours au moins une offre 100 % Santé.' },
      { t: 'card', title: 'Les lignes d\'un devis', check: ['Monture : son prix, et le remboursement limité à 100 € maximum.', 'Verres OD et OG : type et gamme, un prix par verre.', 'Base de remboursement Sécu : le tarif de référence, très faible en panier libre.', 'Part mutuelle estimée, puis reste à charge : ce que vous paierez.'] },
      { t: 'card', title: 'Bien comparer deux devis', check: ['Comparez à équipement équivalent : même type de verres et même gamme.', 'Regardez le reste à charge, pas seulement le prix total.', 'Vérifiez les traitements inclus (antireflet, amincissement…).'] },
      { t: 'small', text: 'Bientôt : scannez vos devis pour une explication ligne par ligne.' }
    ]
  },
  aides: {
    title: 'Les aides pour payer ses lunettes',
    blocks: [
      { t: 'card', title: 'La Complémentaire santé solidaire', lines: ['Une mutuelle proposée par l\'Assurance maladie aux personnes aux revenus modestes. Selon vos revenus, elle est gratuite ou payante ; dans ce cas, le montant dépend de votre âge et reste inférieur à 1 € par jour.'], check: ['Lunettes 100 % Santé sans rien payer, et sans avance de frais.', 'Elle se demande sur votre compte Ameli ou auprès de votre caisse.'] },
      { t: 'card', title: 'Les aides exceptionnelles', lines: ['Votre caisse d\'Assurance maladie ou votre mutuelle peuvent parfois verser une aide ponctuelle si le reste à charge est trop lourd.'] },
      { t: 'card', title: 'Les aides locales', lines: ['Le CCAS de votre mairie peut aussi aider, selon votre situation.'] }
    ]
  },
  casse: {
    title: 'Lunettes cassées ou perdues',
    blocks: [
      { t: 'card', title: 'Ce qu\'il faut savoir', lines: ['Sauf contrat particulier, la mutuelle ne rembourse pas une nouvelle paire avant la date prévue, même si vos lunettes sont cassées ou perdues.'] },
      { t: 'card', title: 'Les exceptions', check: ['Moins de 6 ans : renouvellement possible dès 6 mois si la monture n\'est plus adaptée au visage. Certaines mutuelles ne remboursent alors pas la monture.', 'Votre vue a changé (0,50 dioptrie au total ou plus) : renouvellement anticipé possible.'] },
      { t: 'card', title: 'Les bons réflexes', check: ['Vérifiez si votre magasin vous a proposé une garantie casse : en général 2 ans, selon la formule.', 'Certaines mutuelles et assurances incluent une garantie casse ou perte.', 'Lunettes d\'enfant cassées à l\'école : l\'assurance scolaire peut prendre en charge.', 'Vol ou perte : votre assurance peut rembourser sur présentation de la facture d\'origine ou d\'une facture pro forma établie par votre opticien.', 'Gardez toujours votre facture et votre ordonnance.'] }
    ]
  },
  chirurgie: {
    title: 'Se faire opérer pour ne plus porter de lunettes',
    intro: 'Myope, hypermétrope ou astigmate ? Une opération peut corriger votre vue pour ne plus dépendre de vos lunettes ou de vos lentilles. On l\'appelle la chirurgie réfractive.',
    blocks: [
      { t: 'card', title: 'Le principe', lines: ['Un laser modifie légèrement la forme de la cornée, la « vitre » à l\'avant de l\'œil, pour que l\'image se forme bien net.', 'Pour les très fortes corrections, le chirurgien peut aussi poser un implant dans l\'œil.'] },
      { t: 'card', title: 'Les techniques, en bref', lines: ['LASIK : le laser travaille sous un fin volet de cornée. Récupération rapide, en un ou deux jours.', 'PKR : le laser travaille directement en surface. Quelques jours d\'inconfort, mais pas de volet.', 'SMILE : le laser retire un petit disque de cornée par une mini-incision.', 'Le chirurgien choisit avec vous selon vos yeux.'] },
      { t: 'card', title: 'Pour qui ?', check: ['Adultes, en général à partir de 18 ans.', 'Une vue stable depuis au moins 1 à 2 ans.', 'Un bilan chez un ophtalmologiste chirurgien dit si c\'est possible : épaisseur de la cornée, santé de l\'œil.'] },
      { t: 'card', title: 'Avantages et limites', plus: ['Plus de lunettes ni de lentilles au quotidien dans la plupart des cas.', 'Opération rapide, sans hospitalisation.'], moins: ['Non remboursée par la Sécurité sociale ; certaines mutuelles prévoient un forfait.', 'Ne protège pas de la presbytie : vers 45 ans, des lunettes pour lire seront sans doute nécessaires.'] },
      { t: 'note', kind: 'soft', text: 'Ce n\'est pas la même opération que celle de la cataracte, qui remplace le cristallin devenu opaque avec l\'âge.' },
      { t: 'link', go: 'cataracte', text: 'L\'opération de la cataracte' }
    ]
  },
  cataracte: {
    title: 'L\'opération de la cataracte',
    intro: 'L\'opération des yeux la plus courante en France. Elle se fait quand le voile gêne dans la vie de tous les jours.',
    blocks: [
      { t: 'card', title: 'Le principe', lines: ['Le chirurgien retire le cristallin, la lentille naturelle de l\'œil devenue opaque, et le remplace par un implant : une petite lentille artificielle qui reste dans l\'œil pour toujours.'] },
      { t: 'card', title: 'Comment ça se passe ?', check: ['Une opération courte, sous anesthésie locale, le plus souvent avec de simples gouttes.', 'Vous rentrez chez vous le jour même.', 'Un œil à la fois : le deuxième est opéré quelques semaines plus tard si besoin.'] },
      { t: 'card', title: 'Après l\'opération', check: ['Des gouttes à mettre pendant quelques semaines.', 'La vue s\'éclaircit en quelques jours.', 'Attendez le feu vert de l\'ophtalmologue, souvent environ un mois, avant de refaire vos lunettes.'] },
      { t: 'card', title: 'Et les lunettes ensuite ?', lines: ['L\'implant le plus courant corrige la vue de loin : on garde souvent des lunettes pour lire.', 'Des implants plus élaborés réduisent le besoin de lunettes, avec un supplément qui n\'est pas remboursé.'] },
      { t: 'card', title: 'Le remboursement', lines: ['L\'opération est prise en charge par la Sécurité sociale. Selon le chirurgien ou la clinique, des dépassements d\'honoraires peuvent rester en partie à votre charge : demandez un devis et vérifiez avec votre mutuelle.'] },
      { t: 'note', kind: 'soft', text: 'Des mois ou des années après, la vue peut se voiler à nouveau : c\'est la « cataracte secondaire ». Elle se traite en quelques minutes au laser, sans nouvelle opération.' },
      { t: 'link', go: 'chirurgie', text: 'Se faire opérer pour ne plus porter de lunettes' }
    ]
  },
  securite: {
    title: 'Lunettes de sécurité au travail',
    blocks: [
      { t: 'card', title: 'Le principe', lines: ['Si votre travail demande des lunettes de protection, votre employeur doit vous les fournir, adaptées à votre vue si vous portez des lunettes.'] },
      { t: 'card', title: 'Comment faire ?', check: ['Parlez-en à votre responsable ou au service de santé au travail.', 'L\'employeur prend en charge les lunettes de protection : elles ne passent pas par votre mutuelle.'] },
      { t: 'note', kind: 'soft', text: 'Des lunettes classiques ne protègent pas des chocs ou des projections.' }
    ]
  },
  grossesse: {
    title: 'Grossesse et vision',
    intro: 'Pendant la grossesse, la vue peut changer. Ce n\'est pas une maladie : ce sont les hormones.',
    blocks: [
      { t: 'card', title: 'Ce qui peut changer', check: ['Votre correction peut bouger : on voit un peu moins net, de loin ou de près.', 'Les yeux peuvent être plus secs.', 'Les lentilles peuvent devenir moins confortables.'] },
      { t: 'card', title: 'Est-ce que ça dure ?', lines: ['Cela dépend des cas. Souvent, la vue revient comme avant après la grossesse ; parfois, le changement reste.'] },
      { t: 'card', title: 'Quand refaire ses lunettes ?', lines: ['Attendez plusieurs mois après l\'accouchement avant de faire contrôler votre vue pour de nouvelles lunettes : les hormones agissent encore et la correction n\'est pas stable. Des lunettes faites trop tôt risquent de ne plus convenir ensuite.'] },
      { t: 'note', kind: 'red', text: 'Une vue qui se trouble d\'un coup, des éclairs ou des taches devant les yeux, avec ou sans maux de tête : prévenez tout de suite votre sage-femme ou votre médecin, ou appelez le 15.' },
      { t: 'link', go: 'patho', text: 'Santé des yeux : les maladies fréquentes' }
    ]
  },
  mentions: {
    title: 'Mentions légales',
    intro: 'Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l\'économie numérique. Dernière mise à jour : décembre 2026.',
    blocks: [
      { t: 'card', title: 'Éditeur de l\'application', lines: ['Emily Argy, entrepreneur individuel (micro-entreprise)', 'SIREN : 131 807 257 · SIRET : 131 807 257 00012', 'Adresse : 14 boulevard Commandant René Mouchotte, 29200 Brest', 'Contact : emily.argy@icloud.com', 'Directrice de la publication : Emily Argy'] },
      { t: 'card', title: 'Hébergeur', lines: ['Vercel Inc.', '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis', 'vercel.com'] },
      { t: 'card', title: 'Objet de l\'application', lines: ['EyeXplain est une application d\'information gratuite sur les lunettes, les lentilles, les appareils auditifs, la santé des yeux et leur prise en charge (Sécurité sociale, mutuelle, 100 % Santé).', 'Les montants affichés sont des estimations à partir de prix moyens constatés et des informations que vous saisissez. Seuls le devis de votre professionnel de santé et les garanties de votre contrat de mutuelle font foi.'] },
      { t: 'card', title: 'Avertissement santé', lines: ['EyeXplain informe et oriente : il ne pose aucun diagnostic et ne remplace ni une consultation, ni l\'avis de votre ophtalmologue, de votre médecin, de votre opticien ou de votre audioprothésiste.', 'En cas de doute ou de symptôme, consultez un professionnel de santé. En cas d\'urgence, appelez le 15 ou le 112.'] },
      { t: 'card', title: 'Indépendance', lines: ['EyeXplain est un projet indépendant : il n\'est lié à aucune enseigne d\'optique, aucune mutuelle et aucun réseau de soins. Si des liens partenaires rémunérés sont ajoutés, ils seront clairement signalés et n\'entraîneront aucun surcoût pour vous.'] },
      { t: 'card', title: 'Propriété intellectuelle', lines: ['Les textes, le logo, le nom EyeXplain et la présentation de l\'application sont la propriété de l\'éditeur. Toute reproduction sans autorisation est interdite. Les noms de mutuelles et de réseaux de soins cités appartiennent à leurs propriétaires respectifs.'] },
      { t: 'card', title: 'Responsabilité', lines: ['L\'éditeur fait de son mieux pour fournir des informations exactes et à jour, mais ne peut garantir leur exhaustivité : les règles de remboursement et les prix évoluent. L\'éditeur ne saurait être tenu responsable d\'une décision prise sur la seule base des informations de l\'application.'] },
      { t: 'link', go: 'confidentialite', text: 'Politique de confidentialité' }
    ]
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    intro: 'En bref : vos réponses et vos documents restent sur votre téléphone. Dernière mise à jour : décembre 2026.',
    blocks: [
      { t: 'card', title: 'Responsable du traitement', lines: ['Emily Argy, entrepreneur individuel, 14 boulevard Commandant René Mouchotte, 29200 Brest. Contact : emily.argy@icloud.com'] },
      { t: 'card', title: 'Ce que vous saisissez', lines: ['Votre âge, la date de votre ordonnance, votre mutuelle, les membres de votre famille, vos rappels et vos réponses sont enregistrés uniquement dans votre téléphone (stockage local du navigateur), pour que vous les retrouviez.', 'Ces informations ne sont jamais envoyées à un serveur : ni l\'éditeur, ni personne d\'autre n\'y a accès. Il n\'y a ni compte, ni inscription.'] },
      { t: 'card', title: 'Les scans de documents', lines: ['Quand vous scannez une ordonnance ou une carte de tiers payant, la photo est lue directement sur votre téléphone par un outil de reconnaissance de texte. Elle n\'est ni envoyée, ni conservée : seules les valeurs que vous validez sont enregistrées dans votre téléphone.'] },
      { t: 'card', title: 'Mesure d\'audience', lines: ['Pour améliorer l\'application, nous utilisons Vercel Web Analytics, qui compte les visites sans cookie et de façon anonyme. Pour chaque visite peuvent être enregistrés : la date, la page, le site d\'où vous venez, le pays ou la région, le type d\'appareil, le système et le navigateur.', 'Aucune de vos réponses n\'est transmise. Un visiteur est reconnu par une empreinte technique effacée au bout de 24 heures : il est impossible de savoir qui vous êtes.'] },
      { t: 'card', title: 'Hébergement', lines: ['L\'application est hébergée par Vercel Inc., société située aux États-Unis. Comme tout hébergeur, Vercel peut conserver des journaux techniques (adresse IP, date et heure) pour assurer la sécurité et le bon fonctionnement du service.'] },
      { t: 'card', title: 'Cookies', lines: ['EyeXplain n\'utilise aucun cookie publicitaire ni de suivi. C\'est pourquoi aucun bandeau de consentement ne s\'affiche.'] },
      { t: 'card', title: 'Vos droits', lines: ['Vos données sont dans votre téléphone : vous pouvez les effacer à tout moment dans Infos, rubrique « Vos données et votre vie privée », ou en supprimant l\'application.', 'Pour toute question, ou pour exercer vos droits (accès, rectification, effacement, opposition), écrivez à emily.argy@icloud.com. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).'] },
      { t: 'link', go: 'mentions', text: 'Mentions légales' }
    ]
  },
  ordolen: {
    title: 'Lire son ordonnance de lentilles',
    blocks: [
      { t: 'card', lines: ['OD = œil droit, OG = œil gauche. Une ordonnance de lentilles contient plus d\'informations qu\'une ordonnance de lunettes : la lentille doit épouser la forme de votre œil.'] },
      { t: 'card', title: 'Puissance', lines: ['La correction, en dioptries, comme pour les lunettes : par exemple −2,75.', 'Elle peut être différente de celle de vos lunettes, car la lentille est posée directement sur l\'œil.'] },
      { t: 'card', title: 'Rayon de courbure (RC ou BC)', lines: ['La courbure de la lentille, en millimètres : par exemple 8,6. Elle est choisie pour s\'adapter à la forme de votre œil.'] },
      { t: 'card', title: 'Diamètre (Ø ou DIA)', lines: ['La taille de la lentille, en millimètres : par exemple 14,2.'] },
      { t: 'card', title: 'Si vous êtes astigmate ou presbyte', lines: ['Astigmatisme : lentilles « toriques », avec un cylindre et un axe, comme sur l\'ordonnance de lunettes.', 'Presbytie : lentilles « multifocales », avec une addition.'] },
      { t: 'card', title: 'Le modèle', lines: ['Le nom de la lentille, son rythme de renouvellement (journalière, mensuelle…) et parfois le produit d\'entretien conseillé.'] },
      { t: 'note', kind: 'soft', text: 'Validité : 1 an avant 16 ans, 3 ans à partir de 16 ans, sauf mention contraire de l\'ophtalmologue.' },
      { t: 'link', go: 'lentilles', text: 'Mes lentilles : types, entretien et prix' }
    ]
  },
  ordoaud: {
    title: 'Lire son ordonnance d\'appareils auditifs',
    blocks: [
      { t: 'card', lines: ['Les appareils auditifs doivent être prescrits par un médecin, le plus souvent un ORL, après un examen de l\'audition. L\'ordonnance indique quelle oreille, ou les deux, doit être appareillée.'] },
      { t: 'card', title: 'L\'audiogramme', lines: ['C\'est le graphique de votre audition. De gauche à droite : des sons graves aux sons aigus. De haut en bas : des sons faibles aux sons forts.', 'Plus la courbe descend, plus il faut un son fort pour l\'entendre : la perte est plus importante.', 'En général, l\'oreille droite est notée en rouge (des ronds), l\'oreille gauche en bleu (des croix).'] },
      { t: 'card', title: 'Le niveau de perte', lines: ['Légère : de 21 à 40 dB. On fait répéter, surtout dans le bruit.', 'Moyenne : de 41 à 70 dB. On entend mal une conversation normale.', 'Sévère : de 71 à 90 dB. On n\'entend que les sons forts.', 'Profonde : plus de 90 dB.'] },
      { t: 'note', kind: 'soft', text: 'Votre audioprothésiste vous explique votre audiogramme et vous fait essayer des appareils avant tout achat.' },
      { t: 'link', go: 'audition', text: 'Mes appareils auditifs : gammes et prix' }
    ]
  },
  lexique: {
    title: 'Le petit lexique',
    blocks: [{ t: 'lexique', items: [
      ['Addition (Add)', 'Correction ajoutée pour voir de près, en cas de presbytie.'],
      ['Base de remboursement (BRSS)', 'Le tarif de référence sur lequel la Sécu calcule son remboursement.'],
      ['Classe A / classe B', 'Classe A : équipements 100 % Santé, sans reste à charge. Classe B : panier libre.'],
      ['Contrat responsable', 'La plupart des mutuelles : elles respectent des règles, comme le plafond de 100 € pour la monture.'],
      ['Dioptrie', 'L\'unité de mesure de la correction.'],
      ['OD / OG', 'Œil droit / œil gauche.'],
      ['Panier libre', 'Montures et verres hors 100 % Santé, avec un reste à charge possible.'],
      ['Reste à charge (RAC)', 'Ce qui reste à payer après la Sécu et la mutuelle.'],
      ['Réseau de soins', 'Opticiens partenaires de votre mutuelle, avec des prix négociés.'],
      ['Tiers payant', 'Vous n\'avancez pas la part payée par la Sécu et la mutuelle.'],
      ['Unifocal / progressif', 'Unifocal : une seule distance. Progressif : loin, intermédiaire et près dans le même verre.']
    ] }]
  }
};
window.QUIZ = {
  lunettes: [
    ['Avec le 100 % Santé, je n\'ai le choix qu\'entre deux ou trois montures.', false, 'Chaque opticien doit proposer au moins 17 modèles de montures adultes en 100 % Santé, chacun en deux couleurs.'],
    ['Sauf contrat particulier, la mutuelle rembourse la monture jusqu\'à 100 € maximum.', true, 'C\'est la règle des contrats responsables, la grande majorité des mutuelles.'],
    ['À 14 ans, je peux faire recontrôler ma vue en magasin avec mon ordonnance.', false, 'Avant 16 ans, l\'ordonnance n\'est valable qu\'un an et le contrôle se fait en général chez l\'ophtalmologue ou l\'orthoptiste.'],
    ['Les verres photochromiques sont pris en charge comme des verres correcteurs.', true, 'Ils corrigent la vue : la mutuelle les prend en charge, dans la limite du forfait.'],
    ['Mes lunettes de soleil à ma vue sont toujours remboursées.', false, 'Seulement dans certains cas médicaux, avec une mention spéciale de l\'ophtalmologue sur l\'ordonnance.'],
    ['Mes lunettes ont plus d\'un an et ma correction a changé de 0,50 au total : je peux en avoir de nouvelles prises en charge.', true, 'À partir de 16 ans, un changement de correction d\'au moins 0,50 dioptrie au total permet un renouvellement anticipé.']
  ],
  lentilles: [
    ['La Sécurité sociale rembourse toujours les lentilles.', false, 'Seulement dans certains cas notés par l\'ophtalmo (kératocône, forte myopie…). Sinon, seule la mutuelle les prend en charge.'],
    ['Une ordonnance de lentilles est valable aussi longtemps qu\'une ordonnance de lunettes.', false, 'Elle est valable 1 an avant 16 ans et 3 ans à partir de 16 ans, contre 5 ans pour des lunettes entre 16 et 42 ans.'],
    ['Je peux prendre ma douche avec mes lentilles si je ferme bien les yeux.', false, 'Jamais d\'eau avec des lentilles : ni douche, ni piscine, ni plage. L\'eau du robinet peut provoquer une infection grave.'],
    ['Les lentilles d\'essai sont gratuites en magasin.', true, 'Votre opticien vous les fait tester avant tout achat.'],
    ['Une lentille journalière peu portée peut se remettre le lendemain.', false, 'Une journalière se jette dès qu\'on la retire : elle ne se remet jamais.'],
    ['La correction de mes lentilles est toujours la même que celle de mes lunettes.', false, 'Les lunettes sont un peu devant l\'œil, les lentilles directement dessus : la correction peut changer, surtout si elle est forte.'],
    ['Le forfait lentilles de ma mutuelle se remet à zéro chaque année.', true, 'Il est annuel : pensez à l\'utiliser avant la fin de l\'année.']
  ],
  audition: [
    ['Avec le 100 % Santé, des appareils auditifs peuvent ne rien me coûter.', true, 'Les appareils 100 % Santé sont entièrement pris en charge par la Sécu et une mutuelle responsable.'],
    ['Le prix des appareils auditifs 100 % Santé est plafonné.', true, 'Leur prix ne peut pas dépasser un plafond fixé : 950 € par oreille pour un adulte.'],
    ['Je peux faire renouveler mes appareils auditifs avec une prise en charge tous les 2 ans.', false, 'Le renouvellement pris en charge est possible tous les 4 ans.'],
    ['Avec des appareils rechargeables, je n\'ai plus de piles à acheter.', true, 'Les piles coûtent environ 70 € par an : le rechargeable évite cette dépense.'],
    ['Avant 20 ans, la Sécurité sociale rembourse davantage les appareils auditifs.', true, 'La prise en charge est plus élevée avant 20 ans, et aussi pour les personnes aveugles (cécité).']
  ]
};
