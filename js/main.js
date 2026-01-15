//LOGIN
$(document).ready(function () {
  if ($("#btnLogin").length) {
    $("#btnLogin").on("click", function () {
      window.location.href = "./pages/login.html";
    });
  }

  if ($("#loginForm").length) {
    $("#loginForm").on("submit", function (e) {
      e.preventDefault();

      const email = $("#email").val();
      const password = $("#password").val();

      const EMAIL_VALIDO = "correo@correo.com";
      const PASSWORD_VALIDO = "usuario123";

      if (email === EMAIL_VALIDO && password === PASSWORD_VALIDO) {
        $("#mensaje")
          .removeClass("text-danger")
          .addClass("text-success")
          .text("¡Inicio de sesión exitoso!");

        localStorage.setItem("logueado", "true");

        setTimeout(() => {
          window.location.href = "menu.html";
        }, 1000);
      } else {
        $("#mensaje")
          .removeClass("text-success")
          .addClass("text-danger")
          .text("Correo o contraseña incorrectos");
      }
    });
  }
});

// MENU
$(document).ready(function () {
  let saldo = localStorage.getItem("saldo");
  if (!saldo) {
    saldo = 0;
    localStorage.setItem("saldo", saldo);
  }
  $("#saldo").text(`$ ${parseInt(saldo).toLocaleString("es-CL")}`);

  $("#btnDepositar").click(function () {
    window.location.href = "deposit.html";
  });

  $("#btnEnviar").click(function () {
    window.location.href = "sendmoney.html";
  });

  $("#btnMovimientos").click(function () {
    window.location.href = "transactions.html";
  });
});

// SENDMONEY
$(document).ready(function () {
  var contactModal = new bootstrap.Modal(
    document.getElementById("contactModal")
  );

  const contactoFijo = {
    nombre: "Carolina",
    alias: "Caro",
    rut: "11.111.111-1",
    banco: "bci",
  };

  $("#searchContact").append(
    `<option value="${contactoFijo.rut}">${contactoFijo.nombre} (${contactoFijo.alias})</option>`
  );

  $("#btnNuevoContacto").click(function () {
    contactModal.show();
  });

  $("#guardarContacto").click(function () {
    const nombre = $("#nombre").val().trim();
    const rut = $("#rut").val().trim();
    const alias = $("#alias").val().trim();
    const banco = $("#banco").val().trim();

    if (nombre && rut && alias && banco) {
      $("#nombre, #rut, #alias, #banco").val("");

      contactModal.hide();
    } else {
      alert("Por favor completa todos los campos.");
    }
  });

  $("#btnEnviarDinero").click(function () {
    const monto = parseInt($("#amount").val());
    const contactoSeleccionado = $("#searchContact").val();

    if (!contactoSeleccionado) {
      $("#mensaje")
        .removeClass("text-success")
        .addClass("text-danger")
        .text("Selecciona un contacto.");
      return;
    }

    if (!monto || monto <= 0) {
      $("#mensaje")
        .removeClass("text-success")
        .addClass("text-danger")
        .text("Ingresa un monto válido.");
      return;
    }

    let saldoActual = parseInt(localStorage.getItem("saldo")) || 0;

    if (monto > saldoActual) {
      $("#mensaje")
        .removeClass("text-success")
        .addClass("text-danger")
        .text("No tienes suficiente saldo.");
      return;
    }

    saldoActual -= monto;
    localStorage.setItem("saldo", saldoActual);

    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    movimientos.push({
      tipo: "transferencia bancaria",
      monto: monto,
    });
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    $("#mensaje")
      .removeClass("text-danger")
      .addClass("text-success")
      .text(
        `Se enviaron $${monto.toLocaleString("es-CL")} a ${$(
          "#searchContact option:selected"
        ).text()}`
      );

    setTimeout(() => {
      window.location.href = "menu.html";
    }, 1000);
  });
});

// DEPOSIT
$(document).ready(function () {
  if ($("#depositForm").length) {
    $("#depositForm").on("submit", function (e) {
      e.preventDefault();

      const monto = parseInt($("#depositAmount").val());

      if (!monto || monto <= 0) {
        $("#mensaje")
          .removeClass("text-success")
          .addClass("text-danger")
          .text("Ingresa un monto válido.");
        return;
      }

      let saldoActual = parseInt(localStorage.getItem("saldo")) || 0;
      saldoActual += monto;
      localStorage.setItem("saldo", saldoActual);

      let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
      movimientos.push({
        tipo: "abono",
        monto: monto,
      });
      localStorage.setItem("movimientos", JSON.stringify(movimientos));

      $("#mensaje")
        .removeClass("text-danger")
        .addClass("text-success")
        .text("¡Depósito exitoso!");

      $("#depositAmount").val("");

      setTimeout(() => {
        window.location.href = "menu.html";
      }, 1000);
    });
  }
});

//TRANSACTIONS
$(document).ready(function () {
  if ($("#movimientosList").length) {
    const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

    $("#movimientosList").empty();

    if (movimientos.length === 0) {
      $("#movimientosList").append(`
        <li class="list-group-item text-center text-muted">
          Aún no hay movimientos
        </li>
      `);
    } else {
      movimientos.forEach((mov) => {
        let signo = mov.tipo === "abono" ? "+" : "-";
        let color = mov.tipo === "abono" ? "text-success" : "text-danger";

        $("#movimientosList").append(`
          <li class="list-group-item d-flex justify-content-between align-items-center">
            <span>${mov.tipo.charAt(0).toUpperCase() + mov.tipo.slice(1)}</span>
            <span class="${color} fw-semibold">${signo}$${mov.monto.toLocaleString(
          "es-CL"
        )}</span>
          </li>
        `);
      });
    }
  }
});
