export default {
	async refreshToken () {
		try {
			await refreshToken.run();
			if (refreshToken.data.error) {
				throw new Error(refreshToken.data.error.message);
			}
			await storeValue("accessToken", refreshToken.data.access_token);
			await showAlert("Token rafraîchit !", "success");
			getUserByEmail.clear();
			getUserByPhoneNumber.clear();
			getAllUsersBySalesOwner.clear();
			return getAllUser.run();
		} catch (error) {
			showAlert("Vous devez vous reconnecter", "warning");
			return navigateTo("Login", {}, "SAME_WINDOW");
		}
	}
}