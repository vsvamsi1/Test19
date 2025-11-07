export default {
	ratio: {
		"WEEKLY": 4,
		"EVERY_2_WEEKS": 2,
		"MONTHLY": 1,
		"EVERY_2_MONTHS": 1/2,
		"EVERY_3_MONTHS": 1/3,
		"EVERY_6_MONTHS": 1/6,
		"EVERY_7_MONTHS": 1/7,
		"EVERY_9_MONTHS": 1/9,
		"YEARLY": 1/12,
		"EVERY_2_YEARS": 1/24,
	},
	procedureCategories:[
		{
			"code": "assurance_credit",
			"name":  "Assurance de Prêt"
		},
		{
			"code": "assurance_sante_et_prevoyance",
			"name": "Assurance Santé"
		},
		{
			"code": "assurance_auto",
			"name": "Assurance Auto"
		},
		{
			"code": "assurance_deux_roues",
			"name": "Assurance Deux Roues"
		},
		{
			"code": "assurance_habitation",
			"name": "Assurance Habitation"
		},
		{
			"code": "telephone",
			"name": "Forfait mobile"
		},
		{
			"code": "internet",
			"name": "Forfait internet"
		},
		{
			"code": "telephone_et_internet",
			"name": "Forfait mobile et internet"
		},
		{
			"code": "gaz",
			"name": "Contrat Gaz"
		},
		{
			"code": "electricite",
			"name": "Contrat Electricité"
		},
		{
			"code": "electricite_et_gaz",
			"name": "Electricité et gaz"
		},
		{
			"code": "assurance_rc_professionelle",
			"name": "Assurance RC Professionelle"
		},
		{
			"code": "assurance_mutuelle_entreprise",
			"name": "Assurance Mutuelle d'Entreprise"
		},
		{
			"code": "assurance_prevoyance_collective",
			"name": "Assurance Prévoyance Collective"
		},
		{
			"code": "assurance_decennale_do",
			"name": "Assurance Décennale / DO"
		},
		{
			"code": "assurance_cybersecurite",
			"name": "Assurance Cybersécurité"
		},
		{
			"code": "assurance_vehicules_flotte_auto",
			"name": "Assurance Véhicules & Flotte Auto"
		},
		{
			"code": "assurance_multirisque_locaux",
			"name": "Assurance Multirisque Locaux"
		},
		{
			"code":"assurance_prevoyance_individuelle",
			"name": "Assurance Prévoyance Individuelle"
		},
		{
			"code": "assurance_autres_risques",
			"name": "Assurance Autres Risques"
		}
	],
	isPriceNull: (price) => price === null || price === undefined,
	getMonthlyPrice: (price, periodicity) => price * this.ratio[periodicity],
	getFormattedMonthlyPrice: (price, periodicity) => {
		const result = this.getMonthlyPrice(price, periodicity) / 100;
		if (this.isPriceNull(result) || !periodicity) return "Non renseigné";
		if (result < 0) return "Valeur incorrecte";
		return `${result.toFixed(2)} €`;
	},
	getTimestampFromSelectedDate : (date) => dayjs(date).valueOf(),
}