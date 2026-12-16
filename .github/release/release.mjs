import { appendFileSync } from "node:fs";
import release, { getLogger, resolveConfig, resolveEnvCi } from "@semantic-release/core";

const { env, stdout, stderr } = process;
const cwd = process.cwd();
const envCi = resolveEnvCi({ cwd, env });
const logger = getLogger({ stdout, stderr });
const context = { cwd, env, envCi, logger, stdout, stderr };
const dryRun = !env.GITHUB_ACTIONS || env.GITHUB_REF !== "refs/heads/master";
const { options, plugins } = await resolveConfig(context, { dryRun }, { buildPlugins: true });
const result = await release({ context: { ...context, options }, plugins });
if (env.GITHUB_OUTPUT && !dryRun) {
    appendFileSync(
        env.GITHUB_OUTPUT,
        `new_release_published=${Boolean(result)}\nnew_release_git_tag=${result ? result.nextRelease.gitTag : ""}\n`,
    );
}
