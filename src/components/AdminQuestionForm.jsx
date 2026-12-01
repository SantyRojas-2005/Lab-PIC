const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <p>
      <label htmlFor="admin-question-text">Texto de la pregunta</label>
      <input id="admin-question-text" name="text" type="text" />
    </p>

    <p>
      <label htmlFor="admin-question-type">Tipo</label>
      <select id="admin-question-type" name="type">
        <option value="single">Opción única</option>
        <option value="text">Texto libre</option>
      </select>
    </p>

    <p>
      <label htmlFor="admin-question-options">Opciones (una por línea)</label>
      <textarea
        id="admin-question-options"
        name="options"
        rows={4}
        aria-describedby="admin-options-hint"
      />
    </p>
    <p id="admin-options-hint">
      Escribe una opción por línea si el tipo es opción única.
    </p>

    <p>
      <input id="admin-question-required" name="required" type="checkbox" />
      <label htmlFor="admin-question-required">Obligatoria</label>
    </p>

    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
