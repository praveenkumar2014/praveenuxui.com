# CI/CD Guide — praveenkumar2014/praveenuxui.com

## Existing Workflows
- Detected `.github/workflows` config: `No`

## Recommended Pipeline Stages
1. **Install**: `See manifest file (requirements.txt / pyproject.toml / go.mod / Cargo.toml)`
2. **Lint & Typecheck**: `Add lint script`
3. **Test**: `Add test script`
4. **Build**: `docker build .`
5. **Deploy**: Trigger Coolify webhook, Vercel/Cloudflare deploy, or SSH Docker Compose rollout after checks pass.
