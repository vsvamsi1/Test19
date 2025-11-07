export default {
	replaceUnderscoresWithSpaces(text) {
		return text.replaceAll("_", " ");
	},
	formatDate(date) {
		return dayjs(date).format("DD/MM/YYYY");
	},
	capitalize: (str) => {
		return str[0].toUpperCase() + str.slice(1).toLowerCase();
	},
	getAnswer(procedureDetails, questionLabel, format) {
		if (!procedureDetails.questionList) return "";
		
		const question = procedureDetails.questionList.find((item) => item.questionLabel === questionLabel);
		if (!question) return "";
		
		if (!question.pickedAnswer) return "";
		
		if (format) return format(question.pickedAnswer);
		
		return question.pickedAnswer;
	},
}