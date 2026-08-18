{
  description = "Project description";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";
  };

  outputs = { nixpkgs, ... }:
  let
    system = "x86_64-linux";
  pkgs = nixpkgs.legacyPackages.${system};
  in {
    devShells.${system}.default = pkgs.mkShell {
      buildInputs = with pkgs; [
        nodejs_24
        typescript
        typescript-language-server
        vscode-langservers-extracted
      ];

      prompt = "nodejs";
      shellHook = ''
        printf "node -v: " && node -v
        printf "typescript -v: " && tsc -v
      '';
    };
  };
}
