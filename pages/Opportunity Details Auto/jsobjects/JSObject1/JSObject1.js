export default {
	
	goToOpportunityTable: (category, stepId) => {
	const urlParameters = {
		"category": category,
		"stepId": stepId,
	};
		
	const page = stepId < 3 ? "Opportunités à traiter"	: "Subscriptions Management"
	
	navigateTo(page, urlParameters, "SAME_WINDOW");
  },
	
	goToSubscriptionScreen: () => {
		const urlParameters = {
			userId: appsmith.URL.queryParams.userId,
			email: getProcedureById.data.data.getProcedureById.user.email,
			procedureId: getProcedureById.data.data.getProcedureById.id,
			recurrentSubscriptionId: getProcedureById.data.data.getProcedureById.recurrentSubscriptionId,
		};

		return navigateTo("Subscription Auto", urlParameters, "SAME_WINDOW");
	},
	valid () {
		return holder_first_name.isValid && holder_last_name.isValid && holder_birthdate.isValid && select_holder_occupation.isValid && select_holder_marital_status.isValid && holder_street_number.isValid && holder_route.isValid && holder_postal_code.isValid && holder_city.isValid && holder_country.isValid && select_holder_housing_type.isValid && select_holder_furnished.isValid && select_kilometers.isValid && select_usage.isValid && select_stationnement.isValid && date_achat_vehicule_input.isValid && select_date_first_release_car.isValid && select_finance.isValid && select_immat.isValid && select_date_driving.isValid && select_bonus_malus.isValid && select_nb_sinisters_auto.isValid && select_incidents.isValid && select_type_1s_auto.isValid && select_resp_1s_auto.isValid && select_type_2s_auto.isValid && select_resp_2s_auto.isValid && select_type_3s_auto.isValid && select_resp_3s_auto.isValid && select_resi5year_auto.isValid && select_motif_auto.isValid && select_expectation.isValid && SelectProfile.isValid && SelectHousing.isValid;
	},
	expandContainer: true,
	
		 getDefaultComission() {
		
		if (GetUser.data["0"]?.["commission %"]) {
			return GetUser.data["0"]["commission %"];
		} else if (["AXA", "MALJ", "ACHEEL"].includes(user_new_partner.selectedOptionLabel) ) {
			const partner = Object.values(Nos_Partenaires.data).find(entry => 
        entry["Compagnie"] === user_new_partner.selectedOptionLabel
       );
			return parseInt(partner["Commission"])
		} else {
			return ""
		}
		
	},
	
	
	 calculateAnnualPrice() {
  let annualPrice;
	let price = parseInt(user_new_tarif.text);
	let commissionPercentage = Commission_pourcentage.selectedOptionValue
	 
  switch (user_cotisation.selectedOptionValue) {
    case 'Mensuel':
      annualPrice = price * 12; 
      break;
    case 'Trimestriel':
      annualPrice = price * 4; 
      break;
		case 'Semestriel':
      annualPrice = price * 2; 
      break;	
    case 'Annuel':
      annualPrice = price; 
      break;
    default:
			return 0;  
	}

  let finalPrice = (annualPrice * 0.80 * commissionPercentage) / 100;

  return isNaN(finalPrice) ? 0 : parseInt(finalPrice.toFixed(2));
  
},
}