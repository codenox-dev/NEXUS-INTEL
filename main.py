
import sys
from rich.console import Console
from rich.panel import Panel

console = Console()


def main():
    console.print(
        Panel(
            "[bold cyan]NEXUS // INTEL[/bold cyan]\n"
            "[dim]CYBERSECURITY INTELLIGENCE WORKSTATION[/dim]\n\n"
            "[green]SYSTEM INITIALIZED[/green]",
            title="[bold blue]NEXUS v0.1[/bold blue]",
            border_style="blue"
        )
    )

    if len(sys.argv) > 1 and sys.argv[1] == "dashboard":
        from dashboard.app import app
        console.print("[green]Starting local dashboard...[/green]")
        app.run(host="127.0.0.1", port=5000, debug=False)
    else:
        console.print("Commands:")
        console.print("  python main.py dashboard")
        console.print("  python main.py help")


if __name__ == "__main__":
    main()
