function calculateStream(answers) {
  let science = 0;
  let commerce = 0;
  let arts = 0;

  answers.forEach((a) => {
    if (a === "science") science++;
    if (a === "commerce") commerce++;
    if (a === "arts") arts++;
  });

  if (science >= commerce && science >= arts) {
    return { stream: "Science" };
  }

  if (commerce >= science && commerce >= arts) {
    return { stream: "Commerce" };
  }

  return { stream: "Arts" };
}

export default calculateStream;
