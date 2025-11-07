export default {
	goToPage: () => {
		const urlParameters = {
			"email": appsmith.URL.queryParams.email,
			"procedureId" : appsmith.URL.queryParams.procedureId,
			"recurrentSubscriptionId" : appsmith.URL.queryParams.recurrentSubscriptionId}

		navigateTo('Opportunity Details', 
							 urlParameters,
							 "SAME_WINDOW")
	}
}