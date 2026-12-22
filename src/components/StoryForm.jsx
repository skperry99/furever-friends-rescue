export default function StoryForm({ onSubmit }) {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    onSubmit(form.elements.storyText.value.trim());
    form.reset();
  }

  return (
    <form className="paper" onSubmit={submit}>
      <label>Share your adoption story
        <textarea name="storyText" rows={4} required maxLength={800}
          onChange={e => e.target.setCustomValidity(e.target.value.trim() ? "" : "Please enter a story.")}
          placeholder="What do you remember about your first day together?" />
      </label>
      <button className="pill" type="submit">Add my story</button>
      <small>Your story stays on this page until you leave or refresh.</small>
    </form>
  );
}
