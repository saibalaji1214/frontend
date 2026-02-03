import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
// ... imports
function TopNavbar() {
  // declarind useNavigate
  const navigate = useNavigate();
  //selector
  const user = useSelector((state) => state.user);

  // Dark Mode Logic
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  //function
  const toprofile = () => navigate(`/profilepage/${user._id}`);
  //function
  const tohome = () => navigate("/home");
  //go to search API
  const ToSearch = () => navigate("/search");
  //go to search API
  const Tocommunity = () => navigate("/communitypage");
  return (
    <>
      {["lg"].map((expand) => (
        <Navbar
          key={expand}
          expand={expand}
          className="glass-effect"
          style={{
            height: "80px",
            width: "100%",
            position: "fixed",
            top: "0px",
            zIndex: "1000",
            borderBottom: "1px solid rgba(0,0,0,0.05)"
          }}
          variant="light"
        >
          <Container>
            <Navbar.Brand href="#" onClick={tohome} className="d-flex align-items-center">
              <div style={{
                background: 'var(--ciph-primary)',
                color: 'white',
                padding: '8px',
                borderRadius: '8px',
                marginRight: '12px',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <i className="fa-solid fa-code" style={{ fontSize: '20px' }}></i>
              </div>
              <span style={{
                color: "var(--ciph-secondary)",
                fontWeight: "800",
                fontSize: "22px",
                letterSpacing: "-0.5px"
              }}>
                Cipher<span style={{ color: "var(--ciph-primary)" }}>Schools</span>
              </span>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="end"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  Menu
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-center flex-grow-1 pe-3 gap-4">
                  <Nav.Link onClick={tohome} className="fw-semibold">Home</Nav.Link>
                  <Nav.Link href="/courses" className="fw-semibold">Courses</Nav.Link>
                  <Nav.Link href="/tests" className="fw-semibold">Exams</Nav.Link>
                  <Nav.Link href="/chat" className="fw-semibold">AI Chat</Nav.Link>
                  <Nav.Link href="/certificate" className="fw-semibold">Certificates</Nav.Link>
                  <Nav.Link onClick={() => navigate("/assignments")} className="fw-semibold">Assignments</Nav.Link>
                </Nav>

                <div className="d-flex align-items-center gap-3">
                  {localStorage.getItem("token") && (
                    <Button
                      variant="light"
                      onClick={ToSearch}
                      className="rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                      style={{ width: '40px', height: '40px', background: 'var(--ciph-card-bg)', border: '1px solid var(--ciph-border)' }}
                    >
                      <i className="fa-solid fa-magnifying-glass text-secondary"></i>
                    </Button>
                  )}

                  <Button
                    variant="light"
                    onClick={() => setDarkMode(!darkMode)}
                    className="rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                    style={{ width: '40px', height: '40px', background: 'var(--ciph-card-bg)', border: '1px solid var(--ciph-border)' }}
                  >
                    <i className={`fa-solid ${darkMode ? 'fa-sun text-warning' : 'fa-moon text-secondary'}`}></i>
                  </Button>

                  {localStorage.getItem("token") ? (
                    <div className="d-flex align-items-center gap-2 cursor-pointer" onClick={toprofile} style={{ cursor: 'pointer' }}>
                      <img
                        style={{
                          width: "42px",
                          height: "42px",
                          border: "2px solid var(--ciph-primary)",
                          borderRadius: "50%",
                          objectFit: "cover",
                          padding: '2px'
                        }}
                        src={user.profileImg}
                        alt="user"
                      />
                      <div className="d-none d-lg-block">
                        <div style={{ fontSize: '14px', fontWeight: '700', lineHeight: '1.2' }}>{user.fullName}</div>
                        <div style={{ fontSize: '11px', color: 'gray' }}>Student</div>
                      </div>
                    </div>
                  ) : (
                    <Button
                      className="gfg-btn-primary shadow-sm"
                      onClick={() => navigate('/home')}
                      style={{ padding: "8px 24px" }}
                    >
                      Login
                    </Button>
                  )}
                </div>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
      ))}
    </>
  );
}

export default TopNavbar;
