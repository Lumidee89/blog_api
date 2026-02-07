export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/&/g, '-and-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

export const generateUniqueSlug = async (
  Model: any,
  title: string,
  count = 0
): Promise<string> => {
  const slug = slugify(title);
  const newSlug = count === 0 ? slug : `${slug}-${count}`;
  
  const existing = await Model.findOne({ slug: newSlug, deletedAt: null });
  
  if (existing) {
    return generateUniqueSlug(Model, title, count + 1);
  }
  
  return newSlug;
};