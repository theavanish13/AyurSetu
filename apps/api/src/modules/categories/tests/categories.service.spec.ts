import { BadRequestException, ConflictException, NotFoundException } from "@nestjs/common";
import { CategoriesService } from "../categories.service";

function makeService() {
  const category = {
    findFirst: jest.fn().mockResolvedValue(null),
    findUnique: jest.fn(),
    aggregate: jest.fn().mockResolvedValue({ _max: { displayOrder: 16 } }),
    create: jest.fn().mockImplementation(({ data }) => Promise.resolve(data)),
    update: jest.fn().mockImplementation(({ data }) => Promise.resolve(data)),
  };
  return { service: new CategoriesService({ category } as any), category };
}

describe("CategoriesService (admin)", () => {
  it("creates a category with a slug derived from the title and appended order", async () => {
    const { service, category } = makeService();
    await service.create({ title: "Women's Wellness & Care" });
    expect(category.create.mock.calls[0][0].data).toMatchObject({
      id: "women-s-wellness-and-care",
      slug: "women-s-wellness-and-care",
      displayOrder: 17,
      isActive: true,
    });
  });

  it("rejects a duplicate slug", async () => {
    const { service, category } = makeService();
    category.findFirst.mockResolvedValue({ id: "oral-care" });
    await expect(service.create({ title: "Oral Care" })).rejects.toBeInstanceOf(ConflictException);
  });

  it("rejects a parent that is itself a subcategory", async () => {
    const { service, category } = makeService();
    category.findUnique.mockResolvedValue({ parentId: "root" });
    await expect(service.create({ title: "Deep", parentId: "child" })).rejects.toBeInstanceOf(BadRequestException);
  });

  it("404s when updating an unknown category", async () => {
    const { service, category } = makeService();
    category.findUnique.mockResolvedValue(null);
    await expect(service.update("nope", { title: "x" })).rejects.toBeInstanceOf(NotFoundException);
  });

  it("blocks self-parenting and nesting a category that has children", async () => {
    const { service, category } = makeService();
    category.findUnique.mockResolvedValue({ id: "a", slug: "a", _count: { children: 2 } });
    await expect(service.update("a", { parentId: "a" })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.update("a", { parentId: "b" })).rejects.toBeInstanceOf(BadRequestException);
  });

  it("toggles isActive", async () => {
    const { service, category } = makeService();
    category.findUnique.mockResolvedValue({ id: "a", slug: "a", _count: { children: 0 } });
    await service.update("a", { isActive: false });
    expect(category.update.mock.calls[0][0].data.isActive).toBe(false);
  });
});
