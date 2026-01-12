import { useState } from "react";
import { criarUsuario } from "../services/usuarioService";

export function UsuarioForm() {
  // estados dos inputs
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");

  function handleSubmit(event: React, FormEvent) {
    event.preventDefault();
  }
}
