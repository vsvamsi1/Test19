export default {
	prettifyLabel(label) {
		const trimmedLabel = label.trim();
		const lowercasedLabel = trimmedLabel.replace(/_/g, ' ').toLowerCase();
		return lowercasedLabel.charAt(0).toUpperCase() + lowercasedLabel.slice(1);	
	},
	
	validateLabel(label) {
		const regex = /^[a-z0-9]+(_[a-z0-9]+)*$/;
		return regex.test(label);
	},
}