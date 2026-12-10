import { PapersSection } from "../../assets/styles";

const papers = [
  {
    id: 6,
    label: "R1",
    title: "Occlusion-Aware Object Detection for Autonomous Robots Using Monocular Depth Estimation",
    authors: "C. P. Onyenweaku†, T. Adele†, S. O. Abdulkareem†, & O. H. Eje†",
    venue: "IEEE International Conference on Robotics and Automation (ICRA 2027)",
    year: "2026",
    status: "In review"
  },
  {
    id: 1,
    label: "W1",
    title: "Occlusion for Free: Detecting Occlusion from the Disagreement Between Two Monocular Distance Cues",
    authors: "C. P. Onyenweaku†, T. Adele†, S. O. Abdulkareem†, & O. H. Eje†",
    venue: "GlobalSouthAI Workshop @ NeurIPS 2026",
    year: "2026",
    links: [
      {
        text: "arXiv",
        url: "https://arxiv.org/abs/2611.06899"
      },
      {
        text: "NeurIPS",
        url: "https://neurips.cc/virtual/2026/loc/sydney/162752"
      }
    ]
  },
  {
    id: 2,
    label: "J1",
    title: "Implementation of a Real-Time Maize Leaf Disease Detection System Using Raspberry Pi 5 and YOLOv8",
    authors: "S. Owoeye, F. Durodola, C. Evwidonor, S. O. Abdulkareem, E. Popoola, & I. Akinode",
    venue: "Tehnički glasnik, Vol. 20, No. 3, pp. 432–438, Sep 2026",
    year: "2026",
    status: "Indexed in Web of Science (ESCI), Scopus, ERIH PLUS",
    links: [
      {
        text: "DOI",
        url: "https://doi.org/10.31803/tg-20240919073402"
      }
    ]
  },
  {
    id: 3,
    label: "J2",
    title: "Integrating Attention Modules with YOLOv8 for Enhanced Crack Detection and Segmentation",
    authors: "S. Owoeye, F. Durodola, S. O. Abdulkareem, & O. Omotainse",
    venue: "Kurdistan Journal of Applied Research (KJAR), Vol. 11, No. 1, pp. 121–142, Jun 2026",
    year: "2026",
    links: [
      {
        text: "DOI",
        url: "https://doi.org/10.24017/science.2026.1.9"
      }
    ]
  },
  // Car prices paper: hidden for now (journal site not loading). Matches the CV; restore both together.
  // {
  //   id: 4,
  //   title: "Prediction of Car Prices in Nigeria Using Machine Learning Models",
  //   authors: "S. O. Owoeye, F. O. Durodola, S. O. Abdulkareem, K. M. Makinde, & O. E. Folaranmi",
  //   venue: "Journal of Engineering Research (JER), Vol. 30, No. 3, pp. 115–131, 2025",
  //   year: "2025",
  //   links: [{ text: "Paper", url: "https://jer.unilag.edu.ng/article/view/2884" }]
  // },
  {
    id: 5,
    label: "C1",
    title: "Multi-Lingual Contextual Audio Transcription and Translation to Selected Native Languages",
    authors: "O. O. Nuga, K. A. Amusa, A. J. Olanipekun, S. Matthew, S. B. Owusu, J. O. Salako, P. O. Onabanjo, A. O. Lawal, & S. O. Abdulkareem",
    venue: "2nd Asia Pacific Conference on Innovation in Technology (APCIT), Mysore, India, pp. 1–6, 2025",
    year: "2025",
    status: "Indexed in IEEE Xplore",
    links: [
      {
        text: "DOI",
        url: "https://doi.org/10.1109/APCIT65661.2025.11411245"
      }
    ]
  }
];

const presentations = [
  {
    id: 1,
    label: "P1",
    title: "A Stone Against Goliath: Addressing Occlusion Without LiDAR on Resource-Constrained Robots",
    authors: "T. Adele, C. P. Onyenweaku, S. O. Abdulkareem, & O. H. Eje",
    venue: "Poster, WiML Symposium @ ICML 2026",
    links: [
      {
        text: "Poster",
        url: "/posters/2026_ICML-WiML_Stone-Against-Goliath_Poster.pdf"
      },
      {
        text: "ICML",
        url: "https://icml.cc/virtual/2026/76538"
      }
    ]
  }
];

const Papers = () => {
  const renderAuthorsWithBoldName = (authors) => {
    const targetNames = ["S. O. Abdulkareem", "S. Abdulkareem"];
    const regex = new RegExp(`(${targetNames.map((n) => n.replace(/\./g, "\\.")).join("|")})`, "g");
    const parts = authors.split(regex);

    return parts.map((part, i) =>
      targetNames.includes(part) ? <strong key={i}>{part}</strong> : part
    );
  };

  const renderItem = (paper) => (
    <div key={paper.id} className="paper-item">
      <div className="paper-year">[{paper.label}]</div>
      <div className="paper-content">
        <h3 className="paper-title">{paper.title}</h3>
        <p className="paper-authors">{renderAuthorsWithBoldName(paper.authors)}</p>
        <p className="paper-venue">{paper.venue}</p>
        {paper.status && <p className="paper-status">{paper.status}</p>}
        {paper.links && paper.links.length > 0 && (
          <div className="paper-links">
            {paper.links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="paper-link"
              >
                {link.text}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <PapersSection id="publications">
      <h1>Publications</h1>
      <p className="paper-legend">
        [R] In review · [W] Workshop · [J] Journal · [C] Conference · † Equal contribution
      </p>
      {papers.map(renderItem)}

      <h1 id="presentations" className="presentations-heading">Presentations</h1>
      <p className="paper-legend">[P] Poster</p>
      {presentations.map(renderItem)}
    </PapersSection>
  );
};

export default Papers;
