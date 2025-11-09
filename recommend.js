export default function handler(req, res){
  const plan = "Captain: Mohamed Salah\nMidfield: Bruno Fernandes, Kevin De Bruyne\nForwards: Erling Haaland, Kylian Mbappé"
  const injuries = [
    "Player A - ankle - out 2 weeks",
    "Player B - hamstring - doubtful",
    "Player C - concussion - ruled out"
  ]
  const tips = [
    "Pick players with set pieces",
    "Prefer players with high xG last 4 matches",
    "Consider bench depth for rotation"
  ]
  res.status(200).json({plan, injuries, tips})
}
