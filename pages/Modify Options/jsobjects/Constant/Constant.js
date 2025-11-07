export default {
	defaultCategoryValues: {
		"options": {},
		"optionsDetails": {},
		"optionsCategories": {},
	},
	
	defaultOfferValues: {
		"values": {},
		"ratings": {},
		"customizable": {},
		"informations_paper": "",
	},
	
	optionsTypes: [
		{
    	label: "number",
    	value: "number",
  	},{
    	label: "string",
    	value: "string",
  	},{
    	label: "boolean",
    	value: "boolean",
  	},
	] ,
	
	defaultCategoryBackgroundColor: "#82DB3514",
	defaultCategoryTextColor: "#82DB35",
	
	optionTypeDefaultValues: {
		"number": 0,
		"string": "",
		"boolean": false,
	},
	
	specialsOptionsDefaultValues: {
		"replacement_value": "used_value",
	},
	
	labelFormatError(wrongLabel) {
		return `le label ${wrongLabel} est invalide ; format demandé -> snake_case`
	}
}