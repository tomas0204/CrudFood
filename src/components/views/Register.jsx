import { Card, Button, Row, Col, Form } from "react-bootstrap";
import { Link, NavLink } from "react-router";
import { useForm } from "react-hook-form";


const Register = () => {

   const users = JSON.parse(localStorage.getItem("users")) || [];

   const { register, handleSubmit, formState: { errors } } = useForm();

   const onSubmit = (data) => {
      // 1. Validar contraseñas
      if (data.password !== data.confirmPassword) {
        alert("Las contraseñas no coinciden");
        return;
      }

      // 2. Verificar si el email ya existe
      const emailExiste = users.some((u) => u.email === data.email);
        
      if (emailExiste) {
        alert("El correo ya está registrado");
        return;
      }

      // 3. Si no existe, guardar usuario
      users.push(data);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Usuario registrado con éxito");
};

  return (
    <>
      <Card className=" shadow p-3 mb-5 bg-body rounded card-login">
        <Row xs={1} md={2}>
          <Col>
            <Card.Body>
              <h1 className="text-center mb-4">Registrarse</h1>
            
              <Form onSubmit={handleSubmit(onSubmit)}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Email:</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Ej: juanperez@mail.com"
                    {...register("email", {
                        required: "El email es obligatorio",
                        pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Formato de email inválido"
                        }
                    })}
                    />
                  <Form.Text className="text-danger">
                   {errors.email?.message}
                   </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                  <Form.Label>Contraseña:</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Ingresa una contraseña"
                    {...register("password", {
                        required: "La contraseña es obligatoria",
                        minLength: {
                        value: 6,
                        message: "Debe tener al menos 6 caracteres"
                        }
                    })}
                     
                  />
                  <Form.Text className="text-danger">
                    {errors.password?.message}
                  </Form.Text>
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                  <Form.Label>Confirmar Contraseña:</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Confirma tu contraseña"
                    {...register("confirmPassword", {
                    
                        required: "La confirmación de la contraseña es obligatoria",
                    })}
                  />
                  <Form.Text className="text-danger">
                 {errors.confirmPassword?.message}
                  </Form.Text>
                </Form.Group>
                <Button variant="warning" type="submit">
                    Registrarse
                </Button>
                <Button
                  variant="warning"
                  className="m-3"
                  as={NavLink}
                  to="/login"
                >
                    Iniciar sesión
                </Button>
              </Form>
            </Card.Body>
          </Col>
          <Col>
            <img
              src="https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg"
              alt="Imagen comida"
              className="img-login rounded-3 w-100"
            />
          </Col>
        </Row>
      </Card>
    </>
  )
}

export default Register
