// Keep a city and its country together without forcing a break before the city.
const cityAndCountry = /(\b(?:Gwangju-si|Gwangju|Seoul|Gonjiam|Busan|Gyeongju|Incheon|Suwon|Matsue|Kaohsiung|Ottawa|San Diego), (?:Korea|Japan|Taiwan|Canada|United States)\b)/g;

export function LocationText({ text }: { text: string }) {
  return text.split(cityAndCountry).map((part, index) =>
    index % 2 ? <span className="keep-together" key={index}>{part}</span> : part,
  );
}
