function feedbackCard(feedback, isAdmin = false) {
  const card = document.createElement("article");
  card.className = "rounded-xl border border-b-200/50 bg-white p-4";

  const heading = document.createElement("div");
  heading.className = "mb-2 flex flex-wrap items-center justify-between gap-2";
  const name = document.createElement("strong");
  name.className = "text-sm font-bold";
  name.textContent = feedback.name;
  const rating = document.createElement("span");
  rating.className = "text-sm text-amber-500";
  rating.setAttribute("aria-label", `${feedback.rating} out of 5 stars`);
  rating.textContent = `${"★".repeat(feedback.rating)}${"☆".repeat(5 - feedback.rating)}`;
  heading.append(name, rating);

  const message = document.createElement("p");
  message.className = "text-sm text-b-600";
  message.textContent = feedback.message;
  const date = document.createElement("p");
  date.className = "mt-3 text-[10px] text-b-400";
  const createdAt = new Date(feedback.createdAt);
  date.textContent = Number.isNaN(createdAt.getTime()) ? "" : createdAt.toLocaleDateString();
  card.append(heading, message, date);

  if (isAdmin) {
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "mt-3 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100";
    removeButton.textContent = "Delete feedback";
    removeButton.addEventListener("click", () => deleteFeedback(feedback.id));
    card.append(removeButton);
  }
  return card;
}

function renderFeedback() {
  const feedback = gd("feedback").slice().reverse();
  const publicList = document.getElementById("feedback-list");
  const adminList = document.getElementById("admin-feedback-list");
  const count = document.getElementById("fb-count");

  if (count) count.textContent = String(feedback.length);
  if (publicList) {
    publicList.replaceChildren();
    if (!feedback.length) {
      const empty = document.createElement("p");
      empty.className = "rounded-xl border border-b-200/50 bg-white p-5 text-sm text-b-400";
      empty.textContent = "No feedback yet. Be the first to share your experience.";
      publicList.append(empty);
    } else {
      feedback.slice(0, 5).forEach((entry) => publicList.append(feedbackCard(entry)));
    }
  }
  if (adminList) {
    adminList.replaceChildren();
    if (!feedback.length) {
      const empty = document.createElement("p");
      empty.className = "rounded-xl border border-b-200/50 bg-white p-8 text-center text-sm text-b-400";
      empty.textContent = "No customer feedback yet.";
      adminList.append(empty);
    } else {
      feedback.forEach((entry) => adminList.append(feedbackCard(entry, true)));
    }
  }
}

function submitFeedback(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = document.getElementById("feedback-name").value.trim();
  const message = document.getElementById("feedback-message").value.trim();
  const rating = Number(document.getElementById("feedback-rating").value);
  if (!name || !message || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    showToast("Please enter your name, a rating and feedback.", "lucide:alert-circle", "text-yellow-400");
    return;
  }

  const feedback = gd("feedback");
  feedback.push({
    id: `F-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    message,
    rating,
    createdAt: new Date().toISOString()
  });
  sd("feedback", feedback);
  form.reset();
  renderFeedback();
  showToast("Thank you for sharing your feedback!");
}

function deleteFeedback(id) {
  const feedback = gd("feedback").filter((entry) => entry.id !== id);
  sd("feedback", feedback);
  renderFeedback();
  showToast("Feedback deleted.");
}

renderFeedback();
