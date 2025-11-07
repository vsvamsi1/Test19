export default {
	searchLoading: false,
	searchHasResult: false,
	async searchUserByEmail (email) {
		try {
			this.searchLoading = true;
			if (!email) {
				return showAlert("Pas d'email renseigné", "warning");
			}
			
			await getActiveProceduresForUser.run({ email: email });
			
			if (getActiveProceduresForUser.data.data?.getActiveProceduresForUser.length) {
				this.searchHasResult = true;
				return showAlert("Utilisateur trouvé !", "success");
			}
				
			if (getActiveProceduresForUser.data.errors) {
				return showAlert(getActiveProceduresForUser.data.errors[0].message, "error");
			}
			
			return showAlert("Pas de démarches trouvées", "warning");
    } catch(error) {
			showAlert(error.message, "error");
    } finally {
			this.searchLoading = false;
		}
	},
	async resetSearch () {
		try {
			this.searchHasResult = false;
			return resetWidget("userByEmailInput", true);
		} catch(error) {
			return showAlert(error.message, "error");
    }
	}
}