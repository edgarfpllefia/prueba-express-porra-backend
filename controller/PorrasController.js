const porras = [
  {
    email: "porra1@gmail.com",
    porra: "1-5",
  },
  {
    email: "porra2@gmail.com",
    porra: "1-6",
  },
  {
    email: "porra3@gmail.com",
    porra: "2-2",
  },
  {
    email: "porra4@gmail.com",
    porra: "1-1",
  },
  {
    email: "porra5@gmail.com",
    porra: "1-0",
  },
  {
    email: "porra6@gmail.com",
    porra: "1-3",
  },
];

export function getAllPorras(req, res) {
  res.json({
    porras: porras,
  });
}
