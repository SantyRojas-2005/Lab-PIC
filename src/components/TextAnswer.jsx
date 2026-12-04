const TextAnswer = ({ questionId }) => {
  const inputId = `question-${questionId}-answer`;

  const handleChange = (event) => {
    console.log(`Pregunta ${questionId}: ${event.target.value}`);
  };

  return (
    <p className="text-answer">
      <label htmlFor={inputId}>Tu respuesta</label>
      <textarea
        id={inputId}
        name={`question-${questionId}`}
        rows={4}
        onChange={handleChange}
      />
    </p>
  );
};

export default TextAnswer;
