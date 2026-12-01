const TextAnswer = ({ questionId }) => {
  const inputId = `question-${questionId}-answer`;

  return (
    <p className="text-answer">
      <label htmlFor={inputId}>Tu respuesta</label>
      <textarea id={inputId} name={`question-${questionId}`} rows={4} />
    </p>
  );
};

export default TextAnswer;
