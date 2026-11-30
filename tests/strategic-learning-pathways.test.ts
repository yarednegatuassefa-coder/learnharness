import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { MIT_OCW_PATHWAYS } from "../plugins/strategic-learning/reading-library/mit-ocw-catalogue.js";

const pluginRoot = new URL("../plugins/strategic-learning/", import.meta.url);

test("Strategic Learning Programme exposes seven complete learning pathways", () => {
  assert.deepEqual(
    MIT_OCW_PATHWAYS.map(pathway => pathway.id),
    ["accounting", "finance", "project-management", "construction-management", "computer-science", "enterprise-networking", "software-architecture"],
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


test("Software Architecture pathway distinguishes patterns and includes all core and bonus resources", () => {
  const pathway = MIT_OCW_PATHWAYS.find(item => item.id === "software-architecture");
  assert.ok(pathway, "software architecture pathway exists");
  assert.equal(pathway.stages.length, 6);
  assert.ok(pathway.goal.includes("quality"));
  assert.ok(pathway.project.includes("modular"));
  assert.ok(pathway.skills.length >= 5);
  const resourceUrls = new Set(pathway.resources.map(resource => resource.url));
  for (const url of [
    "https://martinfowler.com/bliki/MonolithFirst.html",
    "https://microservices.io/patterns/microservices.html",
    "https://serverlessland.com/",
    "https://alistair.cockburn.us/hexagonal-architecture/",
    "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs",
    "https://martinfowler.com/eaaDev/EventSourcing.html",
    "https://github.com/donnemartin/system-design-primer",
    "https://learn.microsoft.com/en-us/azure/architecture/",
    "https://aws.amazon.com/builders-library/",
    "https://martinfowler.com/architecture/",
    "https://pdos.csail.mit.edu/6.824/",
  ]) assert.ok(resourceUrls.has(url), `missing architecture resource: ${url}`);
});
