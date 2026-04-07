/**
 * Shared Category Types
 *
 * Supply chain equipment categories — hierarchical taxonomy.
 */

export interface Category {
  id: string
  slug: string
  name: string
  description?: string
  parentId?: string
  children?: Category[]
  /** Custom attribute schema for this category (e.g. forklifts have "liftCapacityLbs") */
  attributeSchema?: CategoryAttributeSchema[]
  listingCount?: number
  sortOrder: number
}

export interface CategoryAttributeSchema {
  key: string
  label: string
  type: "string" | "number" | "select" | "boolean"
  unit?: string
  options?: string[]  // for "select" type
  required?: boolean
}

/**
 * Root categories for Rabot Bazaar.
 * Mirrors supply chain equipment taxonomy used by industry.
 */
export const ROOT_CATEGORIES: Pick<Category, "slug" | "name">[] = [
  { slug: "forklifts", name: "Forklifts & Lift Equipment" },
  { slug: "racking", name: "Racking & Shelving" },
  { slug: "conveyors", name: "Conveyor Systems" },
  { slug: "packaging", name: "Packaging Equipment" },
  { slug: "robotics", name: "Robotics & Automation" },
  { slug: "material-handling", name: "Material Handling" },
  { slug: "climate", name: "HVLS Fans & Climate Control" },
  { slug: "docks", name: "Dock Equipment & Doors" },
  { slug: "safety", name: "Safety Equipment & Signs" },
  { slug: "surplus", name: "Surplus Inventory & Lots" },
  { slug: "software", name: "WMS / Software Licenses" },
  { slug: "other", name: "Other Industrial Equipment" },
]
