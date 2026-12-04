const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const inputId = `question-${questionId}-${option.value}`;

  const handleChange = () => {
    onAnswer(questionId, option.value);
  };

  return (
    <p className="choice-option">
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={handleChange}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </p>
  );
};

export default ChoiceOption;
