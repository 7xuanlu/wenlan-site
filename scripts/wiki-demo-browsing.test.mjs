import test from "node:test";
import assert from "node:assert/strict";
import { getDemoLibrary } from "../src/components/home/wiki-demo-library.ts";
import { isDemoSource } from "../src/components/home/wiki-demo-sources.ts";
import { getDemoGraphEdges, getDemoGraphNeighbors } from "../src/components/home/wiki-library-graph-data.ts";

for (const locale of ["en", "zh-TW", "zh-CN"]) {
  test(`${locale}: sources are only imported documents, of every type`, () => {
    const { resources } = getDemoLibrary(locale);
    const sources = resources.filter(isDemoSource);
    assert.equal(sources.length, 7);
    assert.deepEqual([...new Set(sources.map((resource) => resource.kind))].sort(), ["file", "obsidian", "url"]);
    assert.equal(resources.filter((resource) => resource.kind === "memory").length, 7, "Memories remain available in the library");
  });

  test(`${locale}: graph uses the whole library and retains real bidirectional neighbors`, () => {
    const { resources, notes } = getDemoLibrary(locale);
    const edges = getDemoGraphEdges(resources, notes);
    assert.equal(new Set(edges.map((edge) => edge.join("\0"))).size, edges.length);
    assert.ok(edges.every(([a, b]) => a !== b));
    for (const note of notes) {
      const neighbors = getDemoGraphNeighbors(note.id, edges);
      for (const id of [...note.relatedIds, ...note.sourceIds, ...note.topicIds]) {
        assert.ok(neighbors.includes(id), `${note.id} must connect to ${id}`);
        assert.ok(getDemoGraphNeighbors(id, edges).includes(note.id));
      }
    }
    assert.ok(!getDemoGraphNeighbors("page-agent-loop", edges).includes("page-lumo"), "Do not invent cross-project relationships");
    assert.notDeepEqual(getDemoGraphNeighbors("topic-personal", edges), getDemoGraphNeighbors("page-agent-loop", edges));
  });
}

test("a Memory with a URL remains a Memory, not a Source", () => {
  const memory = { id: "saved-decision", kind: "memory", title: "A decision", body: "", tags: [], href: "https://example.com" };
  assert.equal(isDemoSource(memory), false);
});

test("graph ignores dangling references and self-links", () => {
  const resources = [{ id: "a", kind: "page", relatedIds: ["a", "b", "missing"] }, { id: "b", kind: "topic", relatedIds: ["a"] }];
  assert.deepEqual(getDemoGraphEdges(resources, []), [["a", "b"]]);
});
