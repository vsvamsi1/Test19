export default {
	
	
	 getDefaultComission() {
		
		if (GetUser.data["0"]?.["commission %"]) {
			return GetUser.data["0"]["commission %"];
		} else if (["AXA", "MALJ", "ACHEEL"].includes(user_new_partner.selectedOptionLabel) ) {
			const partner = Object.values(NouveauxPartner.data).find(entry => 
        entry["Compagnie"] === user_new_partner.selectedOptionLabel
       );
			return parseInt(partner["Commission"])
		} else {
			return ""
		}
		
	},
	
	calculateSendDate: () => {
    const [day, month, year] = user_date_effet1.formattedDate.split('/');
    const date = dayjs(`${year}-${month}-${day}`);
    return date.subtract(2, "month").endOf("month").subtract(3, "days").format("YYYY-MM-DD");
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

  let finalPrice = (annualPrice * 0.87 * commissionPercentage) / 100;

  return isNaN(finalPrice) ? 0 : parseInt(finalPrice.toFixed(2));
  
},
	
	generateLetter: () => {
		return `<html>
    <head>
        <meta charset='UTF-8'>
        <link rel="stylesheet" type="text/css" href="//fonts.googleapis.com/css?family=Dancing+Script" />
        <style>
            body {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
                padding-left: 8px;
            }
            .content {
                flex: 1;
            }
            .footer {
                font-size: 8px;
                text-align: center;
            }
        </style>
    </head>
    <body>
        <div class="content">
            <div>
                <br>
                <img src="https://s3.eu-west-1.amazonaws.com/ideel.io/images/Logo-master.svg" class="logo">
                <br> IDEEL
                <br> 20 RUE SAINT NICOLAS
                <br> 75012 PARIS
                <br> ORIAS : 20 006 910
                <br> hello@ideel.io
                <p style='text-align: right; padding-right:8px; font-family: "Dancing Script"'>${user_compagnie_a_resilier.selectedOptionLabel}</p>
                <p style='text-align: right; padding-right:8px; font-family: "Dancing Script"'>${user_adress1.text}</p>
                <p style='text-align: right; padding-right:8px; font-family: "Dancing Script"'>${user_adress2.text}</p>
                <p style='text-align: right; padding-right:8px; font-family: "Dancing Script"'>${user_adress3.text}</p>
                <br> 
                <br> ${MySendingBoxType.data["0"]["Type de contrat"]}
                <br> 
                <br> Lettre recommandée de résiliation
                <br> Client : ${user_last_name.text} ${user_first_name.text}
                <br> Contrat : ${user_ancien_contrat.text}
                <br> 
                <br> 
                <br> ${MySendingBoxType.data["0"]["Type de contrat text"]}
                <br>
                <br> ${user_property.text}
                <br>
                <br> Cette résiliation prendra effet le : ${moment(user_date_effet2.selectedDate).format("DD/MM/YYYY")} à 00h00
                <br>
                <br> À compter de cette date, le bien sera assuré chez ${user_new_partner.selectedOptionLabel}
                <br> Nous vous rappelons que, selon l'article R113-12 du Code des Assurances, nous nous assurons de la continuité de la couverture de l'assuré durant l'opération de résiliation.
                <br>
                <br> Recevez, Madame, Monsieur, nos sincères salutations
                <br>
                <br> IDEEL
                <br>
                <br> Votre courtier en assurances
            </div>
        </div>
        <div class="footer">
            <p>Société par actions simplifiée au capital de 20 393,00 € dont le siège social est 20, rue saint nicolas, 75012 Paris, immatriculée au Registre du Commerce et des Sociétés de Paris sous le numéro 841880792, enregistrée à l'Orias sous le numéro 200 06 910 (site de l'ORIAS : www.orias.fr), représentée par son Président, Edouard Alexandre.</p>
        </div>
    </body>
</html>`
	}

}