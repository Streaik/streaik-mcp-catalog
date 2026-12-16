import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';

const folder = new URL('servers/', import.meta.url);
const entries = await Promise.all((await readdir(folder)).map(async file => ({
  file, ...JSON.parse(await readFile(new URL(file, folder), 'utf8')),
})));
const expected = new Map([
  ['invalid.default-mcp-host/OpenAI-Images', ['/openai-images', 'Authorization']],
  ['invalid.default-mcp-host/Google-Images', ['/google-images', 'x-goog-api-key']],
  ['invalid.default-mcp-host/Google-Agents', ['/google-agents', 'x-goog-api-key']],
  ['invalid.default-mcp-host/OpenAI-Agents', ['/openai-agents', 'Authorization']],
  ['invalid.default-mcp-host/Google-AgentEditor', ['/google-agent-editor']],
  ['invalid.default-mcp-host/Azure-Vault', ['/azure-vault']],
  ['invalid.default-mcp-host/Anthropic-Skills', ['/anthropic-skills', 'x-api-key']],
  ['invalid.default-mcp-host/Anthropic-Agents', ['/anthropic-agents', 'x-api-key']],
  ['invalid.default-mcp-host/Anthropic-Environments', ['/anthropic-environments', 'x-api-key']],
  ['invalid.default-mcp-host/Anthropic-Memories', ['/anthropic-memories', 'x-api-key']],
  ['invalid.default-mcp-host/Anthropic-MemoryStores', ['/anthropic-memory-stores', 'x-api-key']],
  ['invalid.default-mcp-host/Anthropic-MemoryVersions', ['/anthropic-memory-versions', 'x-api-key']],
  ['invalid.default-mcp-host/Anthropic-Vaults', ['/anthropic-vaults', 'x-api-key']],
  ['invalid.default-mcp-host/GitHub-RESTCountries', ['/github-rest-countries']],
  ['invalid.default-mcp-host/ModelContext-Utils', ['/modelcontext-utils']],
  ['invalid.default-mcp-host/ModelContext-Documentation', ['/modelcontext-documentation']],
  ['invalid.default-mcp-host/NederlandWereldwijd', ['/nederlandwereldwijd']],
  ['invalid.default-mcp-host/ZorgkaartNederland', ['/zorgkaartnederland']],
  ['invalid.default-mcp-host/TenderNed', ['/tenderned']],
  ['invalid.default-mcp-host/Zorginzicht', ['/zorginzicht']],
  ['invalid.default-mcp-host/AgentTools', ['/agenttools']],
  ['invalid.default-mcp-host/HTTP', ['/http']],
  ['invalid.default-mcp-host/Calcasa', ['/calcasa']],
  ['invalid.default-mcp-host/GitHub-ClosedXML', ['/github-closedxml']],
  ['invalid.default-mcp-host/Rijksoverheid-Omgevingsinformatie', ['/rijksoverheid-omgevingsinformatie', 'X-Api-Key']],
  ['invalid.default-mcp-host/Rijksoverheid-RuimtelijkePlannen', ['/rijksoverheid-ruimtelijke-plannen', 'X-Api-Key']],
  ['invalid.default-mcp-host/EuropeanCentralBank', ['/european-central-bank']],
  ['invalid.default-mcp-host/EPOnline', ['/ep-online', 'Authorization']],
  ['invalid.default-mcp-host/TweedeKamer', ['/tweede-kamer']],
  ['invalid.default-mcp-host/Stedin-eKlok', ['/stedin-eklok']],
  ['invalid.default-mcp-host/BasisregistratieAdressenGebouwen', ['/basisregistratie-adressen-gebouwen', 'X-Api-Key']],
  ['invalid.default-mcp-host/CentraalBureauStatistiek', ['/centraal-bureau-statistiek']],
  ['invalid.default-mcp-host/DienstUitvoeringOnderwijs', ['/dienst-uitvoering-onderwijs']],
  ['invalid.default-mcp-host/Luchtmeetnet', ['/luchtmeetnet']],
  ['invalid.default-mcp-host/PDOK', ['/pdok']],
  ['invalid.default-mcp-host/Pexels', ['/pexels', 'Authorization']],
  ['invalid.default-mcp-host/Pixabay', ['/pixabay', 'X-Pixabay-Api-Key']],
  ['invalid.default-mcp-host/Unsplash', ['/unsplash', 'Authorization']],
  ['invalid.default-mcp-host/Microsoft-OutlookAutomaticReplies', ['/microsoft-outlook-automatic-replies']],
  ['invalid.default-mcp-host/Microsoft-OutlookCalendar', ['/microsoft-outlook-calendar']],
  ['invalid.default-mcp-host/Microsoft-OutlookCalendarGroups', ['/microsoft-outlook-calendar-groups']],
  ['invalid.default-mcp-host/Microsoft-OutlookCalendarPermissions', ['/microsoft-outlook-calendar-permissions']],
  ['invalid.default-mcp-host/Microsoft-OutlookCategories', ['/microsoft-outlook-categories']],
  ['invalid.default-mcp-host/Microsoft-OutlookMail', ['/microsoft-outlook-mail']],
  ['invalid.default-mcp-host/Microsoft-OutlookMailFolders', ['/microsoft-outlook-mail-folders']],
  ['invalid.default-mcp-host/Microsoft-OutlookDelegatedMail', ['/microsoft-outlook-delegated-mail']],
  ['invalid.default-mcp-host/Microsoft-OutlookSettings', ['/microsoft-outlook-settings']],
  ['invalid.default-mcp-host/Microsoft-OutlookUtils', ['/microsoft-outlook-utils']],
  ['invalid.default-mcp-host/Microsoft-Reports', ['/microsoft-reports']],
  ['invalid.default-mcp-host/Microsoft-DeviceManagement', ['/microsoft-device-management']],
  ['invalid.default-mcp-host/Microsoft-Security', ['/microsoft-security']],
  ['invalid.default-mcp-host/Microsoft-Applications', ['/microsoft-applications']],
  ['invalid.default-mcp-host/Microsoft-Licensing', ['/microsoft-licensing']],
  ['invalid.default-mcp-host/Microsoft-MyAuthenticationMethods', ['/microsoft-my-authentication-methods']],
  ['invalid.default-mcp-host/Microsoft-AuthenticationMethods', ['/microsoft-authentication-methods']],
  ['invalid.default-mcp-host/Microsoft-MySecurity', ['/microsoft-my-security']],
  ['invalid.default-mcp-host/Microsoft-Copilot', ['/microsoft-copilot']],
  ['invalid.default-mcp-host/Microsoft-Copilot-SharePoint', ['/microsoft-copilot-sharepoint']],
  ['invalid.default-mcp-host/Microsoft-IdentityProtection', ['/microsoft-identity-protection']],
  ['invalid.default-mcp-host/Microsoft-IdentityGovernance', ['/microsoft-identity-governance']],
  ['invalid.default-mcp-host/Microsoft-Purview-eDiscovery', ['/microsoft-purview-ediscovery']],
  ['invalid.default-mcp-host/Microsoft-RecordsManagement', ['/microsoft-records-management']],
  ['invalid.default-mcp-host/Microsoft-OneNote', ['/microsoft-onenote']],
  ['invalid.default-mcp-host/Microsoft-OneDrive', ['/microsoft-onedrive']],
  ['invalid.default-mcp-host/Microsoft-OneDriveSharing', ['/microsoft-onedrive-sharing']],
  ['invalid.default-mcp-host/Microsoft-OnlineMeetings', ['/microsoft-online-meetings']],
  ['invalid.default-mcp-host/Microsoft-Users', ['/microsoft-users']],
  ['invalid.default-mcp-host/Microsoft-UserManagement', ['/microsoft-user-management']],
  ['invalid.default-mcp-host/Microsoft-UserPhoto', ['/microsoft-user-photo']],
  ['invalid.default-mcp-host/Microsoft-Teams', ['/microsoft-teams']],
  ['invalid.default-mcp-host/Microsoft-Lists', ['/microsoft-lists']],
  ['invalid.default-mcp-host/Microsoft-ListItems', ['/microsoft-list-items']],
  ['invalid.default-mcp-host/Microsoft-Groups', ['/microsoft-groups']],
  ['invalid.default-mcp-host/Microsoft-Planner', ['/microsoft-planner']],
  ['invalid.default-mcp-host/Microsoft-ProfileCard', ['/microsoft-profile-card']],
  ['invalid.default-mcp-host/Microsoft-SearchConfiguration', ['/microsoft-search-configuration']],
  ['invalid.default-mcp-host/Microsoft-Taxonomy', ['/microsoft-taxonomy']],
  ['invalid.default-mcp-host/Microsoft-ToDo', ['/microsoft-todo']],
  ['invalid.default-mcp-host/Microsoft-Workbooks', ['/microsoft-workbooks']],
  ['invalid.default-mcp-host/Microsoft-Sites', ['/microsoft-sites']],
  ['invalid.default-mcp-host/Microsoft-SharePointPages', ['/microsoft-sharepoint-pages']],
  ['invalid.default-mcp-host/SharePoint-Pages', ['/sharepoint-pages']],
  ['invalid.default-mcp-host/SharePoint-REST', ['/sharepoint-rest']],
  ['invalid.default-mcp-host/Microsoft-ServiceHealth', ['/microsoft-service-health']],
  ['invalid.default-mcp-host/Microsoft-RoleManagement', ['/microsoft-role-management']],
  ['invalid.default-mcp-host/Microsoft-Contacts', ['/microsoft-contacts']],
  ['invalid.default-mcp-host/Microsoft-Bookings', ['/microsoft-bookings']],
  ['invalid.default-mcp-host/Microsoft-BrowserManagement', ['/microsoft-browser-management']],
  ['invalid.default-mcp-host/Microsoft-DeviceUpdates', ['/microsoft-device-updates']],
  ['invalid.default-mcp-host/Microsoft-SoftwareUpdates', ['/microsoft-software-updates']],
  ['invalid.default-mcp-host/OneDrive-Canvas', ['/onedrive-canvas']],
  ['invalid.default-mcp-host/OneDrive-HTMLCanvas', ['/onedrive-html-canvas']],
  ['invalid.default-mcp-host/OneDrive-Skills', ['/onedrive-skills']],
  ['invalid.default-mcp-host/OneDrive-SkillsEditor', ['/onedrive-skills-editor']],
  ['invalid.default-mcp-host/OneDrive-Memory', ['/onedrive-memory']],
  ['invalid.default-mcp-host/SharePoint', ['/sharepoint']],
  ['invalid.default-mcp-host/OpenXML-Excel', ['/openxml-excel']],
  ['invalid.default-mcp-host/OpenXML-Word', ['/openxml-word']],
  ['invalid.default-mcp-host/OpenXML-PowerPoint', ['/openxml-powerpoint']],
  ['invalid.default-mcp-host/Simplicate', ['/simplicate', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-Projects', ['/simplicate-projects', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-Workflows', ['/simplicate-workflows', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-Hours', ['/simplicate-hours', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-Sales', ['/simplicate-sales', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-Invoices', ['/simplicate-invoices', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-CRM', ['/simplicate-crm', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-HRM', ['/simplicate-hrm', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-Timeline', ['/simplicate-timeline', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-Documents', ['/simplicate-documents', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-ProjectSettings', ['/simplicate-project-settings', 'Simplicate-Organization']],
  ['invalid.default-mcp-host/Simplicate-Contact-Sync', ['/simplicate-contact-sync']],
]);
const newResourcePorts = new Set([
  'BasisregistratieAdressenGebouwen', 'CentraalBureauStatistiek', 'DienstUitvoeringOnderwijs',
  'Luchtmeetnet', 'PDOK', 'Pexels', 'Pixabay', 'Unsplash',
]);
const exactLegacyPorts = new Set([
  'AgentTools', 'HTTP', 'Calcasa', 'GitHub-ClosedXML',
  'ModelContext-Documentation', 'NederlandWereldwijd', 'ZorgkaartNederland', 'TenderNed', 'Zorginzicht',
  'OneDrive-Canvas', 'OneDrive-HTMLCanvas', 'OneDrive-Skills',
]);
const sourceFolder = name => name === 'AgentTools' ? 'Agent' : name;

test('catalog carries one complete registry document per built-in route', () => {
  assert.deepEqual(new Set(entries.map(({ server }) => server.name)), new Set(expected.keys()));
  assert.equal(entries.length, expected.size);
  for (const entry of entries) {
    const { file, server, capabilities, obo } = entry;
    const [path] = expected.get(server.name);
    const drive = path === '/microsoft-onedrive' || path === '/sharepoint';
    const canvasOrSkills = ['/onedrive-canvas', '/onedrive-html-canvas', '/onedrive-skills'].includes(path);
    const skillsEditor = path === '/onedrive-skills-editor';
    const memory = path === '/onedrive-memory';
    const agentEditor = path === '/google-agent-editor';
    const vault = path === '/azure-vault';
    const customSimplicate = path.startsWith('/simplicate-');
    const resourceOnly = ['/simplicate-timeline', '/simplicate-documents', '/simplicate-project-settings'].includes(path);
    const graph = path.startsWith('/microsoft-') || path.startsWith('/openxml-') || path === '/github-closedxml' || drive || canvasOrSkills || skillsEditor || memory || agentEditor || (customSimplicate && !resourceOnly);
    const classic = path === '/sharepoint-pages' || path === '/sharepoint-rest';
    const hasInstructions = drive || canvasOrSkills || skillsEditor || memory || agentEditor || customSimplicate || path === '/google-agents' ||
      ['/microsoft-workbooks', '/microsoft-purview-ediscovery', '/microsoft-records-management', '/modelcontext-utils',
        '/tweede-kamer', '/stedin-eklok'].includes(path) || path.startsWith('/rijksoverheid-');
    assert.equal(file, `${path.slice(1)}.json`);
    assert.deepEqual(Object.keys(entry), ['file', 'server', 'capabilities', ...(graph || classic || vault ? ['obo'] : []), ...(hasInstructions ? ['instructions'] : [])]);
    if (vault) assert.deepEqual(obo, { '.vault.azure.net': 'https://vault.azure.net/.default' });
    if (graph) {
      assert.deepEqual(Object.keys(obo), ['graph.microsoft.com']);
      for (const scope of obo['graph.microsoft.com'].split(' ')) assert.match(scope, /^https:\/\/graph\.microsoft\.com\/[A-Za-z][\w.]+$/);
    }
    if (classic) {
      assert.deepEqual(obo, { '.sharepoint.com': 'https://{tenantName}.sharepoint.com/.default' });
      for (const template of capabilities.resourceTemplates) assert.ok(template.uriTemplate.startsWith('https://{tenantName}.sharepoint.com/'));
    }
    assert.deepEqual(Object.keys(capabilities), ['resources', 'resourceTemplates', 'prompts']);
    for (const value of Object.values(capabilities)) assert.ok(Array.isArray(value));
    assert.equal(server.$schema, 'https://static.modelcontextprotocol.io/schemas/2025-10-17/server.schema.json');
    assert.match(server.name, /^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/);
    assert.ok(server.title && server.description);
    if (path === '/agenttools') {
      // This private catalog keeps the legacy description verbatim for client compatibility.
      assert.equal(server.description, 'Utility tools for agents: log internal thoughts, pause execution during workflows, ask follow-up questions and finish tasks.');
    } else if (path === '/tenderned') {
      assert.equal(server.description, 'Zoek en analyseer NL-aanbestedingen, publicaties en gunningen voor marktverkenning en inschrijvingen.');
    } else if (path === '/onedrive-skills') {
      assert.equal(server.description, 'Discover and read Skills (SKILL.md) instructions and Skill files stored in your OneDrive /skills folder.');
    } else assert.ok(server.description.length <= 100);
    assert.match(server.version, /^\d+\.\d+\.\d+$/);
    assert.equal(server.remotes.length, 1);
    assert.equal(server.remotes[0].type, 'streamable-http');
    assert.equal(server.remotes[0].url, `https://default-mcp-host.invalid/${server.name.split('/').at(-1).toLowerCase()}`);
    for (const field of ['id', 'path', 'provider', 'header', 'scheme']) assert.ok(!(field in server));
  }
});

test('canonical paths and compatibility aliases are unique across the fixed catalog', () => {
  const paths = new Set();
  let aliases = 0;
  for (const { file, server } of entries) {
    const canonical = new URL(server.remotes[0].url).pathname;
    const previous = `/${file.slice(0, -5)}`;
    const routes = new Set([canonical, previous]);
    aliases += routes.size - 1;
    for (const path of routes) {
      assert.match(path, /^\/[a-z0-9]+(?:[-_.][a-z0-9]+)*$/);
      assert.ok(!paths.has(path), `Duplicate fixed MCP path: ${path}`);
      paths.add(path);
    }
  }
  assert.equal(aliases, 44);
});

test('all fixed canonical paths match AIHappey server definitions', async t => {
  const sourceEnv = process.env.AIHAPPEY_MCP_SOURCE;
  if (!sourceEnv) return t.skip('Set AIHAPPEY_MCP_SOURCE to the legacy Servers folder for URL parity testing.');
  const { join } = await import('node:path');
  for (const { server } of entries) {
    const name = server.name.split('/').at(-1);
    if (name === 'Simplicate-Contact-Sync') continue; // Split out of the legacy CRM server.
    const source = JSON.parse((await readFile(join(sourceEnv, sourceFolder(name), 'Server.json'), 'utf8')).replace(/^\uFEFF/, ''));
    assert.equal(new URL(server.remotes[0].url).pathname, `/${source.serverInfo.name.toLowerCase()}`, name);
  }
});

test('headers declare required secret inputs, without publishing credential values', () => {
  const keyedPorts = {
    BasisregistratieAdressenGebouwen: ['bag_api_key', ''],
    Pexels: ['pexels_api_key', ''],
    Pixabay: ['pixabay_api_key', ''],
    Unsplash: ['unsplash_access_key', 'Client-ID '],
  };
  function assertSecretInput(input) {
    assert.equal(input.format, 'string');
    assert.equal(input.isRequired, true);
    assert.equal(input.isSecret, true);
    assert.ok(input.placeholder);
    for (const field of ['value', 'default', 'choices']) assert.ok(!(field in input));
  }

  for (const { server } of entries) {
    const { headers } = server.remotes[0];
    const [, expectedHeader] = expected.get(server.name);
    if (!expectedHeader) {
      assert.equal(headers, undefined);
      continue;
    }
    const plans = server.name.endsWith('/Rijksoverheid-RuimtelijkePlannen');
    const simplicate = expectedHeader === 'Simplicate-Organization';
    assert.equal(headers.length, simplicate ? 3 : plans ? 2 : 1);
    const [header] = headers;
    assert.equal(header.name, expectedHeader);
    const port = keyedPorts[server.name.split('/').at(-1)];
    if (port) {
      const [variable, prefix] = port;
      assert.equal(header.isRequired, true);
      assert.equal(header.isSecret, true);
      assert.equal(header.value, `${prefix}{${variable}}`);
      assert.ok(!('default' in header) && !('choices' in header));
      assert.deepEqual(Object.keys(header.variables), [variable]);
      assertSecretInput(header.variables[variable]);
    } else if (header.name === 'Authorization') {
      const epOnline = server.name.endsWith('/EPOnline');
      const variable = epOnline ? 'ep_online_api_key' : 'openai_api_key';
      assert.equal(header.isRequired, true);
      if (epOnline) assert.equal(header.isSecret, true);
      assert.equal(header.value, `${epOnline ? '' : 'Bearer '}{${variable}}`);
      assert.ok(!('default' in header) && !('choices' in header));
      assert.deepEqual(Object.keys(header.variables), [variable]);
      assertSecretInput(header.variables[variable]);
    } else if (simplicate) {
      assert.deepEqual(headers.map(item => item.name), ['Simplicate-Organization', 'Authentication-Key', 'Authentication-Secret']);
      assert.equal(header.value, '{simplicate_organization}');
      assert.equal(header.isRequired, true);
      assert.equal(header.isSecret, false);
      assert.deepEqual(Object.keys(header.variables), ['simplicate_organization']);
      const organization = header.variables.simplicate_organization;
      assert.equal(organization.format, 'string');
      assert.equal(organization.placeholder, 'my-company');
      assert.equal(organization.isRequired, true);
      assert.equal(organization.isSecret, false);
      for (const field of ['value', 'default', 'choices']) assert.ok(!(field in organization));
      for (const [index, variable] of ['simplicate_api_key', 'simplicate_api_secret'].entries()) {
        const item = headers[index + 1];
        assert.equal(item.value, `{${variable}}`);
        assert.equal(item.isRequired, true);
        assert.equal(item.isSecret, true);
        assert.deepEqual(Object.keys(item.variables), [variable]);
        assertSecretInput(item.variables[variable]);
      }
    } else if (header.name === 'X-Api-Key') {
      assert.equal(header.isRequired, true);
      assert.equal(header.isSecret, true);
      assert.equal(header.value, '{omgevingswet_api_key}');
      assert.ok(!('default' in header) && !('choices' in header));
      assert.deepEqual(Object.keys(header.variables), ['omgevingswet_api_key']);
      assertSecretInput(header.variables.omgevingswet_api_key);
      if (plans) {
        const crs = headers[1];
        assert.equal(crs.name, 'Accept-Crs');
        assert.equal(crs.isRequired, false);
        assert.equal(crs.isSecret, false);
        assert.equal(crs.value, '{accept_crs}');
        assert.deepEqual(Object.keys(crs.variables), ['accept_crs']);
        assert.equal(crs.variables.accept_crs.default, 'epsg:4258');
        assert.deepEqual(crs.variables.accept_crs.choices, ['epsg:4258', 'epsg:28992']);
      }
    } else {
      assert.ok(!('variables' in header));
      assertSecretInput(header);
    }
  }
});

test('the three provider-backed MCPs publish icons for light and dark themes', () => {
  for (const file of ['anthropic-skills.json', 'google-images.json', 'openai-images.json']) {
    const { server: { icons } } = entries.find(entry => entry.file === file);
    assert.ok(Array.isArray(icons) && icons.length, `${file} must publish icons`);
    for (const { src, theme } of icons) {
      assert.equal(new URL(src).protocol, 'https:');
      assert.ok(theme === undefined || theme === 'light' || theme === 'dark');
    }
    for (const theme of ['light', 'dark']) {
      assert.ok(icons.some(icon => !icon.theme || icon.theme === theme), `${file} must have an icon for ${theme} mode`);
    }
  }
});

test('ported capabilities match the AI Happey contracts, except omitted widgets', async t => {
  // The source checkout is optional; builds and ordinary catalog validation don't depend on it.
  const sourceEnv = process.env.AIHAPPEY_MCP_SOURCE;
  if (!sourceEnv) return t.skip('Set AIHAPPEY_MCP_SOURCE to the legacy Servers folder for migration parity testing.');
  const { join } = await import('node:path');
  for (const { server, capabilities, obo, instructions } of entries) {
    const name = server.name.split('/').at(-1);
    if (!obo && !exactLegacyPorts.has(name) && !newResourcePorts.has(name) && !name.startsWith('Rijksoverheid-') && !['GitHub-RESTCountries', 'ModelContext-Utils'].includes(name)) continue;
    const base = join(sourceEnv, sourceFolder(name));
    const load = async (file, key) => JSON.parse((await readFile(join(base, file), 'utf8')).replace(/^\uFEFF/, ''))[key];
    const optional = (file, key) => load(file, key).catch(error => { if (error.code === 'ENOENT') return []; throw error; });
    assert.deepEqual(capabilities.resources, (await optional('Resources.json', 'resources')).filter(resource => !resource.uri.startsWith('ui://')));
    assert.deepEqual(capabilities.resourceTemplates, await optional('ResourceTemplates.json', 'resourceTemplates'));
    assert.deepEqual(capabilities.prompts, await optional('Prompts.json', 'prompts'));
    if (exactLegacyPorts.has(name)) {
      const legacy = await load('Server.json', 'serverInfo');
      const { $schema, repository, remotes, ...info } = server;
      assert.deepEqual({ ...info, name }, legacy);
      assert.deepEqual(obo, await load('Server.json', 'obo'));
    }
    if (['Microsoft-OneDrive', 'Microsoft-Users', 'Microsoft-UserManagement', 'SharePoint', 'OneDrive-SkillsEditor'].includes(name)) {
      assert.deepEqual(obo, await load('Server.json', 'obo'));
    }
    if (name === 'Microsoft-Teams') {
      const legacy = (await load('Server.json', 'obo'))['graph.microsoft.com'].split(' ');
      const port = obo['graph.microsoft.com'].split(' ');
      for (const scope of legacy) assert.ok(port.includes(scope), `Missing delegated scope ${scope}`);
    }
    if (instructions !== undefined && !['Simplicate-Contact-Sync', 'Simplicate-Documents'].includes(name))
      assert.equal(instructions, await load('Server.json', 'instructions'));
  }
});
