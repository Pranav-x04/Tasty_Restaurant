const db=require('../../../config/config')
const getMenuQuery = async (req, res) => {
  
  const { page = 1, limit = 5, type, category, sortOrder, search } = req.body;//Acts as backup

  try {
    const offset = (page - 1) * limit; 
    const baseQuery = db('menu')
      .modify(builder => {
        if (type) builder.whereRaw('LOWER(type) = ?', [type.toLowerCase()]);
        if (category) builder.whereRaw('LOWER(category) = ?', [category.toLowerCase()]);
        if (search) builder.whereRaw('LOWER(name) LIKE ?', [`%${search.toLowerCase()}%`]);
        if (sortOrder === 'asc' || sortOrder === 'desc') 
        {
          builder.orderBy('price', sortOrder);
        }
      });

    const [data, [{ total }]] = await Promise.all([
      baseQuery.clone().select('*').limit(limit).offset(offset),//Fetches the actual menu items(current page)
      baseQuery.clone().count('* as total')// Counts how many total items match the filters 
    ]);

    res.json({ data, total });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Something went wrong!" });
  }
};

module.exports = { getMenuQuery };
