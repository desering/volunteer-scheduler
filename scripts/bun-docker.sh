function docker_dev_server() {
    case $1 in
        start)
            docker compose --profile bun up --build --abort-on-container-exit 
            ;;
        prune)
            docker compose --profile bun down -v
            ;;
        *)
            >&2 echo "Runs a bun dev server in docker. Uses project's directory for resources, so likely compatible with a local bun. \nUsage:\n  $0 {start|prune}"
            ;;
    esac
}

function docker_bun() {
    ## Runs a bun in docker. Use it as if it was local bun
    # run an anonymous container. don't bother with running the command in a bun-dev service container
    docker compose run \
     -e FORCE_COLOR=1 \
     --remove-orphans \
     --quiet --build \
     --rm --no-deps --workdir /app \
     bun-dev bun "$@"
}