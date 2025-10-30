const DEFAULT_SCP_DATA = [
  {
    id: "001",
    item: "SCP-001",
    class: "Euclid",
    description:
      "A statue-like entity that moves at high speed when not observed. It kills by snapping the neck of its victim.",
    containment:
      "Must be kept in a locked container. Personnel must maintain direct eye contact with SCP-173 until the container is re-secured.",
  },
  {
    id: "002",
    item: "SCP-002",
    class: "Euclid",
    description:
      "A humanoid resembling a plague doctor. It can cause death through touch and attempts to 'cure' its victims.",
    containment:
      "Kept in a standard secure cell. Direct interaction requires Level 3 authorization.",
  },
  {
    id: "003",
    item: "SCP-003",
    class: "Euclid",
    description:
      "A tall humanoid that becomes extremely agitated when its face is viewed. Once seen, it will pursue and kill the viewer.",
    containment:
      "Faces must not be viewed, including photos or video. Contained in a light-proof cell.",
  },
  {
    id: "004",
    item: "SCP-004",
    class: "Keter",
    description:
      "A massive reptilian creature with high intelligence and extreme hostility toward all life. It can regenerate from nearly any injury.",
    containment:
      "Contained in an acid-filled chamber. Destruction attempts are ongoing.",
  },
  {
    id: "005",
    item: "SCP-005",
    class: "Safe",
    description:
      "A friendly orange slime-like creature that produces feelings of happiness and euphoria.",
    containment:
      "Allowed free movement within the facility with supervision. Feeding schedule includes sweets and candies.",
  },
  {
    id: "006",
    item: "SCP-006",
    class: "Keter",
    description:
      "An old humanoid that corrodes all matter it touches and can pass through solid walls.",
    containment:
      "Contained in a reinforced steel cube suspended by wires. Access restricted to testing only.",
  },
  {
    id: "007",
    item: "SCP-007",
    class: "Safe",
    description:
      "Two small teardrop-shaped robots that roll around on wheels and show curiosity toward staff and objects.",
    containment:
      "Free to roam Site-19. Must be kept away from hazardous objects.",
  },
  {
    id: "008",
    item: "SCP-008",
    class: "Euclid",
    description:
      "An IKEA store with no visible end. Once inside, it is almost impossible to leave. Inhabitants call it 'The Infinite IKEA'.",
    containment:
      "Perimeter guarded by Foundation agents posing as store employees. No civilian access permitted.",
  },
  {
    id: "009",
    item: "SCP-009",
    class: "Euclid",
    description:
      "An unlit stairwell that appears infinite. Sounds of a crying child can be heard, though the source is unknown.",
    containment:
      "Entry is sealed behind reinforced steel doors. Access is restricted to testing.",
  },
  {
    id: "010",
    item: "SCP-010",
    class: "Keter",
    description:
      "An unknown object that cannot be remembered. Any attempt to describe it fails immediately.",
    containment:
      "Contained in a secure, sealed chamber. Researchers cannot recall its properties.",
  },
  {
    id: "011",
    item: "SCP-011",
    class: "Euclid",
    description:
      "A red circular mirror-like disc that allows travel into alternate dimensions when held by a human.",
    containment:
      "Stored in a secure locker. Testing requires Level 4 authorization.",
  },
  {
    id: "012",
    item: "SCP-512",
    class: "Safe",
    description:
      "A small bottle containing red pills. One pill cures all known diseases and injuries.",
    containment:
      "Kept in a locked cabinet. Only used for emergency medical cases with O5 approval.",
  },
  {
    id: "013",
    item: "SCP-013",
    class: "Safe",
    description:
      "A green jade ring that causes extreme tiredness and resistance to anomalous effects when worn.",
    containment:
      "Stored in a small jewelry box at Site-19. Handle with protective gloves.",
  },
  {
    id: "014",
    item: "SCP-014",
    class: "Safe",
    description:
      "A small floating sphere that emits soft music and calms aggressive behavior.",
    containment:
      "Kept in a padded containment chamber. May be used for therapy sessions under supervision.",
  },
  {
    id: "015",
    item: "SCP-015",
    class: "Safe",
    description:
      "A digital recording of a basketball game that replays events differently each viewing, showing players aware of being trapped.",
    containment:
      "Stored on a secure Foundation server. No unauthorized playback permitted.",
  },
  {
    id: "016",
    item: "SCP-016",
    class: "Euclid",
    description:
      "A videotape of a Ronald Reagan speech that becomes more disturbing each playback, with the speaker mutilated by unseen forces.",
    containment:
      "Kept in a secure media locker. Playback only under controlled conditions.",
  },
  {
    id: "017",
    item: "SCP-017",
    class: "Euclid",
    description:
      "A mobile app that, once installed, causes the user to see a humanoid wolf figure following them forever.",
    containment:
      "Mobile devices with SCP-1471 installed must be destroyed. Research ongoing into visual hallucination mechanics.",
  },
  {
    id: "018",
    item: "SCP-018",
    class: "Keter",
    description:
      "A small teddy bear capable of creating copies of itself from human tissue.",
    containment:
      "Held in a locked containment cell. Copies destroyed on sight.",
  },
  {
    id: "019",
    item: "SCP-019",
    class: "Euclid",
    description:
      "A metal cabinet that leads into an endless, shifting maze filled with hostile entities.",
    containment:
      "Door must remain locked at all times when not under exploration.",
  },
  {
    id: "020",
    item: "SCP-020",
    class: "Safe",
    description:
      "An ordinary notebook that writes back when someone writes inside it, often giving helpful advice.",
    containment:
      "Stored in a locked drawer. May be used for psychological support sessions.",
  },
];

// 🧩 LocalStorage Functions
export function getSCPData() {
  const stored = localStorage.getItem("scp_data");
  return stored ? JSON.parse(stored) : DEFAULT_SCP_DATA;
}

function saveSCPData(data) {
  localStorage.setItem("scp_data", JSON.stringify(data));
}

export function getSCPById(id) {
  return getSCPData().find((scp) => scp.id === id);
}

export function addSCP(newSCP) {
  const data = getSCPData();
  data.push(newSCP);
  saveSCPData(data);
}

export function updateSCP(id, updatedSCP) {
  const data = getSCPData().map((scp) =>
    scp.id === id ? { ...scp, ...updatedSCP } : scp
  );
  saveSCPData(data);
}

export function deleteSCP(id) {
  const data = getSCPData().filter((scp) => scp.id !== id);
  saveSCPData(data);
}
1