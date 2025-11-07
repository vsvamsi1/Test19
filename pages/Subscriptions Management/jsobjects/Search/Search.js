export default {
	defaultStepIds: [2, 3],
	isLoading: getProcedureBySalesOwner.isLoading || getAllOptimizationByStepAndCat.isLoading,
	initPage: async () => {
		Sales_List.run();
		await getAllOptimizationByStepAndCat.run({
			categories: this.getFilterCategories(),
			currentStepIds: this.getFilterStepIds(),
		})
	},
		getFilterStepIds: () => {
		const stepIdsFromUrl = appsmith.URL.queryParams.stepId;
			
		
		if (stepSelect.selectedOptionLabel) 
			return [stepSelect.selectedOptionValue];	

		if (stepIdsFromUrl)
			return [parseInt(appsmith.URL.queryParams.stepId)];

		return this.defaultStepIds;
	},
	getFilterCategories: () => {
		const categoriesFromUrl = appsmith.URL.queryParams.category;

		if (categorySelect.selectedOptionLabel)
			return [categorySelect.selectedOptionValue];

		if (categoriesFromUrl)
			return categoriesFromUrl.split(',').map(item => item.trim());

		return [];
	},
	getFilterStartAndEndTimes:  () => ({
		...( StartDate.selectedDate ? { startTime: utils.getTimestampFromSelectedDate(StartDate.selectedDate) } : {} ),
		...( EndDate.selectedDate ? { endTime: utils.getTimestampFromSelectedDate(EndDate.selectedDate) } : {} ),
	}),
	async searchAllOpportunities() {
		try{
			getProcedureBySalesOwner.clear();
			await getAllOptimizationByStepAndCat.run({
				categories: this.getFilterCategories(),
				currentStepIds: this.getFilterStepIds(),
				...this.getFilterStartAndEndTimes(),
			});

			if (getAllOptimizationByStepAndCat.data.errors)
				throw new Error(getAllOptimizationByStepAndCat.data.errors[0].message);

			showAlert("Opportunité(s) trouvée(s) par Filtres !", "success");
		} catch(error) {
			showAlert(`Opportunité(s) introuvable(s) avec ces filtres ! (${error.message})`, "error");
		}
	},
	async searchOpportunitiesBySalesOwner() {
		try{
			getAllOptimizationByStepAndCat.clear();
			await getProcedureBySalesOwner.run({
				salesOwnerEmail: SalesOwnerEmailSelect.selectedOptionValue,
				categories: this.getFilterCategories(),
				currentStepIds: this.getFilterStepIds(),
				...this.getFilterStartAndEndTimes(),
			});

			if (getProcedureBySalesOwner.data.errors)
				throw new Error(getProcedureBySalesOwner.data.errors[0].message);

			showAlert("Opportunité(s) trouvée(s) par SalesOwner !", "success");
		} catch(error) {
			showAlert(`Opportunité(s) introuvable(s) pour ce Sales ! (${error.message})`, "error");
		}
	},
	async searchOpportunities(args = { resetTable: false }) {
		try {
			const { resetTable } = args;

			if (resetTable) 
				resetWidget("SharedOpportunitiesTable", true);

			if (SalesOwnerEmailSelect.selectedOptionValue) 
				return await this.searchOpportunitiesBySalesOwner();

			return await this.searchAllOpportunities();
		} catch (error) {
			showAlert(`Opportunité(s) introuvable(s). Vérifiez vos informations. (${error.message})`, "error");
		}
	},
	async cleanFilters() {
		try{
			resetWidget("EndDate", true); 
			resetWidget("StartDate", true);
			resetWidget("categorySelect", true);
			resetWidget("SalesOwnerEmailSelect", true);
			resetWidget("DateTimeFiltersSwitch", true);
			resetWidget("SharedOpportunitiesTable", true);
			resetWidget("stepSelect", true);
			getProcedureBySalesOwner.clear();
			await getAllOptimizationByStepAndCat.run({ 
				currentStepIds: this.defaultStepIds 
			});
		} catch(error) {
			return showAlert(error.message, "error");
		} 
	},
}