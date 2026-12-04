const TextAnswer = ({ questionId, value, onAnswer }) => {
  const inputId = `question-${questionId}-answer`;

  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <p className="text-answer">
      <label htmlFor={inputId}>Tu respuesta</label>
      <textarea
        id={inputId}
        name={`question-${questionId}`}
        rows={4}
        value={value}
        onChange={handleChange}
      />
    </p>
  );
};

export default TextAnswer;
