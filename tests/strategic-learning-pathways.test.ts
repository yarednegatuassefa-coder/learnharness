import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { MIT_OCW_PATHWAYS } from "../plugins/strategic-learning/reading-library/mit-ocw-catalogue.js";

const pluginRoot = new URL("../plugins/strategic-learning/", import.meta.url);

test("Strategic Learning Programme exposes six complete learning pathways", () => {
  assert.deepEqual(
    MIT_OCW_PATHWAYS.map(pathway => pathway.id),
    ["accounting", "finance", "project-management", "construction-management", "computer-science", "enterprise-networking"],
  );

  for (const pathway of MIT_OCW_PATHWAYS) {
    assert.ok(pathway.name.trim(), `${pathway.id} has a name`);
    assert.equal(pathway.stages.length, 6, `${pathway.id} has six learning stages`);
    assert.ok(pathway.goal.trim(), `${pathway.id} has a learning goal`);
    assert.ok(pathway.project.trim(), `${pathway.id} has an applied capstone`);
    assert.ok(pathway.skills.length >= 3, `${pathway.id} has competency targets`);
    assert.ok(pathway.resources.length >= 2, `${pathway.id} has source links`);

    for (const resource of pathway.resources) {
      assert.ok(resource.label.trim(), `${pathway.id} resource has a label`);
      assert.ok(resource.note.trim(), `${pathway.id} resource has a source note`);
      assert.equal(new URL(resource.url).protocol, "https:", `${pathway.id} resource uses HTTPS`);
    }
  }
});

test("the community plugin mounts the pathway catalogue and ships its sibling data file", async () => {
  const [main, readme, backend] = await Promise.all([
    readFile(new URL("dist/main.js", pluginRoot), "utf8"),
    readFile(new URL("README.md", pluginRoot), "utf8"),
    readFile(new URL("dist/backend.cjs", pluginRoot), "utf8"),
  ]);

  assert.match(main, /import \{ MIT_OCW_PATHWAYS \} from "\.\.\/reading-library\/mit-ocw-catalogue\.js"/);
  assert.match(main, /MIT_OCW_PATHWAYS\.forEach/);
  assert.match(main, /mitOcwLibraryView\(\)/);
  assert.match(readme, /## Open Learning Pathways Library/);
  assert.doesNotMatch(readme, /## MIT OpenCourseWare Applied Learning Library/);
  assert.match(backend, /HARVARD CS50x AND CISCO CCNP ENTERPRISE LEARNING PATHWAYS/);
  assert.match(backend, /do not target real networks without authorization/i);
});
