import { startups } from '../data/data.js'

export const getAllData = (req, res) => {
  const { industry, country, continent, is_seeking_funding, has_mvp } = req.query

  const filteredData = startups.filter(startup => {
    if (industry && startup.industry.toLowerCase() !== industry.toLowerCase()) return false
    if (country && startup.country.toLowerCase() !== country.toLowerCase()) return false
    if (continent && startup.continent.toLowerCase() !== continent.toLowerCase()) return false
    if (is_seeking_funding && startup.is_seeking_funding !== JSON.parse(is_seeking_funding)) return false
    if (has_mvp && startup.has_mvp !== JSON.parse(has_mvp)) return false
    return true
  })

  res.json(filteredData)
}