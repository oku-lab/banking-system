"use client";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import PinModal from "@/components/PinModal";
import SuccessModal from "@/components/successModal"
import { toast } from "react-hot-toast";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function page() {
 const [showPin, setShowPin] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);
const [loading, setLoading] = useState(false);
const router = useRouter();

const searchParams = useSearchParams(); 
const network = searchParams.get("network");
const amount = searchParams.get("amount");
const plan = searchParams.get("plan");
const number = searchParams.get("number");

const handleConfirm = async () => {
  setLoading(true);

  try {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      toast.error("User not logged in ❌");
      return;
    }

    const user = JSON.parse(storedUser);

    const response = await fetch(
      "http://localhost/bank_api/transactions/create-data.php", // ✅ changed
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          type: "Data", // ✅ changed
          amount: Number(amount),
          description: `${network} ${plan} (${number})`
        })
      }
    );

    const text = await response.text();
    console.log("RAW RESPONSE:", text);

    const data = JSON.parse(text);

    if (data.success) {
      toast.success("Data purchase successful ✅"); // ✅ changed
      setShowSuccess(true);
    } else {
      toast.error(data.message || "Transaction failed ❌");
    }

  } catch (err) {
    console.error(err);
    toast.error("Server error — is XAMPP running?");
  } finally {
    setLoading(false);
  }
};

  return (
    <>
    
    <div className='min-h-screen bg-cover bg-center p-5' style={{backgroundImage:"url('/purple girl.png')"}}>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className='flex justify-center items-center'>
            <div className="relative z-10 w-[1200px] h-[520px] p-4 rounded-3xl flex justify-between overflow-hidden shadow-2xl bg-[#0d0618a2] shadow-[0_0_40px_rgba(255,255,255,0.30)]">
                
                <div className=' w-[50%] bg-[#e9d4ffba] rounded-3xl flex justify-center items-center flex-col'>
                    <Image src={"/girlandcat.png"} height={3000} width={3000} alt="girlandcat"/>
                </div>

                {/* Airtime transfer section */}
                 <div className=' w-[50%] rounded-3xl flex justify-center items-center flex-col'>
                    <h1 className="text-5xl text-purple-500 mb-10 mt-3">Confirmation page</h1>
                    <div>
                        <div className="flex justify-between gap-30">
                            <h1 className="text-white text-xl">Super fast transaction</h1>
                            <h1 className="text-white text-xl">✅</h1>
                        </div>
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-xl">Subcription Affordability</h1>
                            <h1 className="text-white text-xl">✅</h1>
                        </div>
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-xl">App Usability</h1>
                            <h1 className="text-white text-xl">✅</h1>
                        </div>
                    </div>
                    <div className="border-3 border-purple-800 backdrop-blur-md rounded-2xl p-6 mt-4 shadow-lg">
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-lg">Nigerian Network:</h1>
                            <h1 className="text-white text-xl">{network}</h1>
                        </div><hr />
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-lg">Airtime Plan:</h1>
                            <h1 className="text-white text-xl">{plan}</h1>
                        </div><hr />
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-lg">Phone number:</h1>
                            <h1 className="text-white text-xl">{number}</h1>
                        </div><hr />
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-lg">Amount:</h1>
                            <h1 className="text-white text-xl">₦{amount}</h1>
                        </div><hr />
                    </div>
                    <div className="flex justify-center">
                        <button onClick={() => setShowPin(true)}
                            className=" mx-20
                            w-full py-2 px-30 rounded-full mt-8
                            text-white font-semibold
                            hover:opacity-90 transition bg-gradient-to-t from-[#a401f5] to-blue-800">Proceed</button>
                    </div>
                    
                </div>   
            </div>

        </div>
    </div>
    <PinModal
        isOpen={showPin}
        onClose={() => setShowPin(false)}
        onConfirm={() => {
          setShowPin(false);
          handleConfirm();   // 🔥 THIS IS THE KEY
        }}
      />

      <SuccessModal
        isOpen={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          router.push("/dashboard");
        }}
      />        
   </>     
  )
}



<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Karepoint Preloader</title>
    <link rel="stylesheet" href="style.css">
    <link rel="shortcut icon" href="/img/karepoint logo 101.png" type="image/x-icon">
    <link rel="stylesheet" href="/asset/css/bootstrap.min.css">
    <link rel="stylesheet" href="/asset/css/bootstrap-grid.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Carattere&family=Imperial+Script&family=Lobster+Two:ital,wght@0,400;0,700;1,400;1,700&family=Merriweather:ital,opsz,wght@0,18..144,300..2000;1,18..144,300..2000&display=swap"
        rel="stylesheet">

    <style>
        body{
            overflow-y: hidden;
        }
        .welcome {
            height: 40vh;
        }

        .loading {
            display: flex;
            justify-content: center;
            height: 30vh;
            overflow: visible;
        }

        .loading-text {
            margin-top: 20px;
            font-size: 24px;
            font-weight: bold;
            letter-spacing: 4px;
            animation: flicker 20s infinite alternate;
        }

        .loading1,
        .loading2,
        .loading3,
        .loading4,
        .loading5,
        .loading6 {
            
            border-radius: 50%;
            border-block-start: 7px solid;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: spin 8s linear infinite;
        }

        .loading1 {
            height: 240px;
            width: 240px;
            border-color: #0079BB;
        }

        .loading2 {
            height: 220px;
            width: 220px;
            border-color: #02661b;
        }

        .loading3 {
            height: 200px;
            width: 200px;
            border-color: #0079BB;
        }

        .loading4 {
            height: 180px;
            width: 180px;
            border-color: #02661b;
        }

        .loading5 {
            height: 160px;
            width: 160px;
            border-color: #0079BB;
        }

        .loading6 {
            height: 140px;
            width: 140px;
            border-color: #02661b;
        }

        @keyframes spin {
            from {
                transform: rotate(0deg);
            }

            to {
                transform: rotate(-360deg);
            }
        }

        .fade-out {
            animation: fadeOut 8s forwards;
        }

        @keyframes fadeOut {
            to {
                opacity: 0;
                visibility: hidden;
            }
        }

        #h1Font {
            font-family: "Lobster Two", sans-serif;
            font-weight: 700;
            font-style: normal;
        }
        
    </style>
</head>

<body>
    <div class="welcome text-center">
        <div class="d-flex justify-content-center">
            <div class="letter" style="font-size: 7vw; font-family: Imperial Script, cursive;
            font-weight: 700;
            font-style: normal; color: #02661b;">W</div>
            <div class="letter" style="font-size: 7vw; font-family: Imperial Script, cursive;
            font-weight: 700;
            font-style: normal; color: #02661b;">e</div>
            <div class="letter" style="font-size: 7vw; font-family: Imperial Script, cursive;
            font-weight: 700;
            font-style: normal; color: #02661b;">l</div>
            <div class="letter" style="font-size: 7vw; font-family: Imperial Script, cursive;
            font-weight: 700;
            font-style: normal; color: #02661b;">c</div>
            <div class="letter" style="font-size: 7vw; font-family: Imperial Script, cursive;
            font-weight: 700;
            font-style: normal; color: #02661b;">o</div>
            <div class="letter" style="font-size: 7vw; font-family: Imperial Script, cursive;
            font-weight: 700;
            font-style: normal; color: #02661b;">m</div>
            <div class="letter" style="font-size: 7vw; font-family: Imperial Script, cursive;
            font-weight: 700;
            font-style: normal; color: #02661b;">e</div>
            <div class="letter" style="font-size: 7vw; font-family: Imperial Script, cursive;
            font-weight: 700;
            font-style: normal; color: #02661b;">.</div>
        </div>
        <span class="fs-1 d-flex justify-content-center" style="font-family: Imperial Script, cursive;">to</span>
        <div class="text-decoration-underline d-flex justify-content-center fs-2 fw-bold">
            Kare<span class="rounded-3 me-2 text-white bg-dark px-1">point</span>Health Service
        </div>
    </div>

    <div class="loading">
        <div class="loading1">
            <div class="loading2">
                <div class="loading3">
                    <div class="loading4">
                        <div class="loading5">
                            <div class="loading6">
                                <img src="/img/karepoint logo 101.png" alt=""
                                    style="border-radius: 50%; height: 130px; width: 130px;">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="fs-3 text-center" style="font-family: Imperial Script, cursive;">
        <span class="loading-text">Loading...</span>
        <div class="fs-4 fst-italic mt-2">
            Please wait while we prepare your experience. Loading & preparing secure clinical environment…
        </div>
    </div>

    <!-- ✅ Correct GSAP link -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>

    <script><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>KarePoint</title>
  <title>karepoint</title>
     <link rel="stylesheet" href="./style.css">
  <link rel="shortcut icon" href="/img/karepoint logo 101.png" type="image/x-icon">
  <link rel="stylesheet" href="/asset/css/bootstrap.min.css">
  <link rel="stylesheet" href="/asset/css/bootstrap-grid.css">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Carattere&family=Imperial+Script&family=Lobster+Two:ital,wght@0,400;0,700;1,400;1,700&family=Merriweather:ital,opsz,wght@0,18..144,300..900;1,18..144,300..900&display=swap"
    rel="stylesheet">
  <style>
    html , body {
      overflow-x: hidden;
    }
    #nav {
      background: rgba(0, 0, 0, 0.233);
      border: 4px solid rgba(8, 8, 8, 0.507);
      /* height: 100px; */
      box-shadow: 0 5px 30px rgba(18, 153, 0, 0.925);
    }

    .maintexthero {
      font-family: "Lobster Two", sans-serif;
  font-weight: 700;
  font-style: normal;
    }

    .merriweather {
      font-family: "Merriweather", serif;
      font-optical-sizing: auto;
      font-weight: bold;
      font-style: normal;
      font-variation-settings:
        "

    }

    .hero-section {
  background: radial-gradient(circle at center, #3cff00 0%, #000000 80%);
  border-radius: 30px;
}

.hero-img {
  height: 280px;
  object-fit: cover;
  border: 5px solid #026616;
  border-radius: 0px 80px 0px 80px;
  transition: transform 0.4s ease;
}
.hero-img:hover {
  transform: scale(1.05);
}

.about-img {
  height: 420px;
  object-fit: cover;
  border: 6px solid #026616;
  border-radius: 25px;
}

/* Services Section */
.services-section {
  background: linear-gradient(135deg, #026616, #000);
  border-radius: 25px;
}

/* Buttons */
.btn-success, .btn-light {
  border-radius: 25px;
  transition: transform 0.3s ease, background-color 0.3s ease;
}
.btn-success:hover {
  background-color: #014c12;
  transform: scale(1.05);
}
.btn-light:hover {
  background-color: #dfffe0;
  transform: scale(1.05);
}

/* FAQ Accordion */
.accordion-button {
  background-color: white;
  color: #026616;
  font-weight: bold;
}
.accordion-button:focus {
  box-shadow: 0 0 0 0.25rem rgba(2, 102, 22, 0.3);
}
.accordion-button:not(.collapsed) {
  background-color: #026616;
  color: white;
}

/* Responsive Adjustments */
@media (max-width: 768px) {
  .hero-img {
    height: 200px;
  }
  .about-img {
    height: 300px;
  }
  .display-4, .display-5 {
    font-size: 1.8rem;
  }
}

.video-section {
  border-radius: 25px;
}

.video-card {
  border: 4px solid #026616;
  transition: all 0.4s ease;
  background-color: #000;
}

.video-card:hover {
  transform: scale(1.03);
  box-shadow: 0 0 25px rgba(2, 102, 22, 0.6);
  border-color: #3cff00;
}

.video-player {
  width: 100%;
  height: 230px;
  object-fit: cover;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 20px;
}

.video-player:hover {
  filter: brightness(1.1);
}

@media (max-width: 768px) {
  .video-player {
    height: 200px;
  }
}

.testimonial-card {
  background-color: #f8f9fa;
  border: 2px solid #026616;
  border-radius: 25px;
  padding: 20px;
  width: 250px;
  transition: transform 0.4s, box-shadow 0.4s;
}

.testimonial-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 35px rgba(2, 102, 22, 0.3);
}

.testimonial-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.carousel-control-prev-icon,
.carousel-control-next-icon {
  background-size: 100%, 100%;
}

@media (max-width: 768px) {
  .testimonial-card {
    width: 90%;
  }
}

.footer {
  background-color: #f8f9fa;
  transition: all 0.3s ease-in-out;
}

/* Logo Image */
.footer-logo {
  height: 120px;
  width: auto;
  transition: transform 0.4s ease;
}
.footer-logo:hover {
  transform: scale(1.05);
}

/* Links */
.footer-link {
  display: inline-block;
  color: #212529;
  text-decoration: none;
  position: relative;
  transition: all 0.3s ease;
}

.footer-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -2px;
  height: 2px;
  width: 0%;
  background-color: #198754;
  transition: width 0.3s ease;
}

.footer-link:hover {
  color: #198754;
}
.footer-link:hover::after {
  width: 100%;
}
/* Faded floating crosses background */


  </style>
</head>

<body style="background-color: white;" class=" text-light">
<nav id="nav" class="navbar navbar-expand-md mx-3" style="border-radius: 0 0 20px 20px;">
    <div class="container-fluid">

      <!-- Brand -->
      <a class="navbar-brand d-flex align-items-center" 
 href="#" style="-webkit-text-stroke: 1.5px black; ">
        <img src="/img/karepoint.png" alt="karepoint logo"  class="img-fluid me-2" style="height: 80px; width: auto;">
        <span class="fw-bold fs-2 text-success" ><i>karepoint</i></span>
      </a>

      <!-- Toggler -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse"
        aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Collapsible content -->
      <div class="collapse navbar-collapse justify-content-center" id="navbarCollapse">

        <!-- Nav links -->
        <ul class="navbar-nav mb-2 mb-md-0 gap-4 fs-5 text-dark align-items-center" style="font-weight: 500;">
          <li class="nav-item"><a class="nav-link active text-dark" id="demax" href="./home.html">Home</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./about.html">About</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./blog.html">Blog</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./contact.html">Contact</a></li>

          <!-- Get Help button (only visible inside collapsed menu on small screens) -->
          <li class="nav-item d-md-none mt-3">
            <a href="./contact.html" id="demax" class="btn btn-dark rounded-5 fs-5 fw-bold px-4 py-2">Get help +</a>
          </li>
        </ul>
      </div>

      <!-- Get Help button (visible only on medium and larger screens) -->
      <div class="d-none d-md-block">
        <a href="#" id="demax" class="btn btn-dark fs-5 rounded-5 fw-bold px-4 py-2">Get help +</a>
      </div>
    </div>
  </nav>
<!-- HERO SECTION -->
<section
  style="
    position: relative;
    overflow: hidden;
    height: 85vh;
    background: radial-gradient(circle at top, rgba(48, 252, 85, 0.6), rgb(0, 60, 10) 60%, rgba(0, 0, 0, 1));
  "
  class="pb-5 text-center m-2 hero-section"
>
  <!-- ✨ Animated Cross Background Layer -->
  <div class="cross-bg"></div>

  <div class="container-fluid py-5 position-relative" style="z-index: 2;">
    <h1 class="fw-bold text-light maintexthero" style="font-size:4vw;">ABOUT KARE-POINT <br> HEALTH SERVICE</h1>
    <p class="text-light opacity-75 mb-4 merriweather">
      Our mission is to guide you toward healing, balance, and emotional well-being through compassionate,<br>
      professional psychological support.
    </p>
    <button class="btn btn-light px-4 py-2 fw-bold text-success">Reach Out To KARE-POINT</button>
  </div>

  <!-- Image Row -->
  <div class="container mt-4 position-relative" style="z-index: 2;">
    <div class="row g-4 justify-content-center">
      <div class="col-6 col-md-3" data-aos="zoom-out">
        <img src="/img/mental1.jpg" class="img-fluid hero-img" alt="">
      </div>
      <div class="col-6 col-md-3" data-aos="zoom-out">
        <img src="/img/mental2.jpg" class="img-fluid hero-img" alt="">
      </div>
      <div class="col-6 col-md-3" data-aos="zoom-out">
        <img src="/img/mental3.jpg" class="img-fluid hero-img" alt="">
      </div>
      <div class="col-6 col-md-3" data-aos="zoom-out">
        <img src="/img/mental5.jpg" class="img-fluid hero-img" alt="">
      </div>
    </div>
  </div>
</section>


<!-- ABOUT MR DUKE -->
<div class="container py-5" data-aos="fade-left"
>
  <header class="text-center mb-5">
    <h1 style="color: #026616;" class="display-5 fw-bold t maintexthero">Empowering Minds,<br class="d-none d-md-block">One Person At A Time</h1>
    <p  class=" mx-auto" style="max-width:720px;color: black;">
      At KarePoint Psychology Center, Mr.Duke Ezikpe Mma combines years of clinical experience with compassion and proven methods to help individuals achieve emotional balance, clarity, and lasting wellbeing.
    </p>
  </header>

  <div class="row g-4 align-items-center">
    <div class="col-lg-6">
      <div class="p-4 bg-light rounded-4 shadow-sm h-100">
        <div class="d-flex align-items-start mb-3">
          <div class="rounded-3 bg-success text-white d-inline-flex align-items-center justify-content-center p-3">
            <i class="bi bi-heart-pulse fs-4"></i>
          </div>
          <div class="ms-3">
            <h2 style="color: #026616;" class="h4 mb-1 ">Meet Mr. Duke Ezikpe Mma – Dedicated to Your Mental Wellness</h2>
            <span class="badge bg-success mt-1">About</span>
          </div>
        </div>

        <p class="text-dark">
          Mr. Duke Ezikpe Mma believes that understanding the mind is the key to unlocking happiness and growth. His approach focuses on empathy, active listening, and personalized strategies that empower you to overcome challenges and rediscover peace.
        </p>

        <ul class="list-group list-group-flush mt-3">
          <li class="list-group-item border-0 p-2">
            <i class="bi bi-check-circle-fill text-success fs-5 me-2"></i>
            Compassion-Driven Care – Every session centers around understanding you deeply.
          </li>
          <li class="list-group-item border-0 p-2">
            <i class="bi bi-check-circle-fill text-success fs-5 me-2"></i>
            Evidence-Based Methods – Therapies built on science and proven success.
          </li>
          <li class="list-group-item border-0 p-2">
            <i class="bi bi-check-circle-fill text-success fs-5 me-2"></i>
            Growth That Lasts – Building a healthier, happier future.
          </li>
        </ul>
      </div>
    </div>

    <div class="col-lg-6 text-center">
      <img src="/img/duke.png" alt="Mr Duke Psychologist" class="img-fluid rounded-4 shadow-sm about-img">
    </div>
  </div>
</div>
<!-- MR DUKE VIDEO SECTION -->
<section class="py-5 text-center video-section" style="background-color:#ffffff;">
  <div class="container" data-aos="fade-right"
>
    <span class="badge bg-success mb-2 text-uppercase">Our Videos</span>
    <h1 class="fw-bold maintexthero" style="color:#026616;">Mr. Duke Clinical Psychology Videos</h1>
    <p class="text-dark mb-5 merriweather">
      Explore powerful insights and lessons from Mr. Duke on mental wellness, resilience, and emotional balance.
    </p>

    <!-- Video Grid -->
    <div class="row g-4 justify-content-center" >
      <!-- Video 1 -->
      <div class="col-sm-6 col-lg-4" data-aos="zoom-out"
>
        <div class="video-card position-relative rounded-4 overflow-hidden shadow-sm">
          <video class="w-100 video-player" controls playsinline>
            <source src="video/blog.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <!-- Video 2 -->
      <div class="col-sm-6 col-lg-4"data-aos="zoom-out"
>
        <div class="video-card position-relative rounded-4 overflow-hidden shadow-sm">
          <video class="w-100 video-player" controls playsinline>
            <source src="videos/video2.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <!-- Video 3 -->
      <div class="col-sm-6 col-lg-4"data-aos="zoom-out"
>
        <div class="video-card position-relative rounded-4 overflow-hidden shadow-sm">
          <video class="w-100 video-player" controls playsinline>
            <source src="videos/video3.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <!-- Video 4 -->
      <div class="col-sm-6 col-lg-4"data-aos="zoom-out"
>
        <div class="video-card position-relative rounded-4 overflow-hidden shadow-sm">
          <video class="w-100 video-player" controls playsinline>
            <source src="videos/video4.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <!-- Video 5 -->
      <div class="col-sm-6 col-lg-4"data-aos="zoom-out"
>
        <div class="video-card position-relative rounded-4 overflow-hidden shadow-sm">
          <video class="w-100 video-player" controls playsinline>
            <source src="videos/video5.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <!-- Video 6 -->
      <div class="col-sm-6 col-lg-4"data-aos="zoom-out"
>
        <div class="video-card position-relative rounded-4 overflow-hidden shadow-sm">
          <video class="w-100 video-player" controls playsinline>
            <source src="videos/video6.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  </div>
</section>


<!-- Message Section -->
<section
  style="
    background: linear-gradient(
      rgba(2, 102, 22, 0.7),
      rgba(0, 0, 0, 0.7)
    );
    color: white;
    padding: 60px 0;
 border-radius: 20px; "
data-aos="fade-left"
>
  <div class="container py-5">
    <div class="row g-4 align-items-center">

      <!-- Left Section -->
      <div class="col-lg-7">
        <small class="text-uppercase text-light">Editorial</small>
        <h2 class="fw-bold mt-2" style="font-family: 'Lobster', cursive;color: black;">
          <span class="d-block">Message</span>
          <span style="color: white;" class=" fst-italic">from</span>
          <span class="d-block">KarePoint</span>
        </h2>

        <p class="mt-4" style="font-family: 'Merriweather', serif;">
          <strong>Mission:</strong><br>
          At KarePoint Health Services, we foster mental health and emotional well-being through both online and onsite engagement, strategically partnering with organizations to extend our reach and offer consultation services. We are dedicated to equipping healthcare professionals with the skills and knowledge to deliver exceptional, patient-centered care. We achieve this by providing reputable training, accessible and culturally sensitive healthcare, and evidence-based psychological services to diverse populations. We also support the healthcare ecosystem through the provision of medical and laboratory equipment.
        </p>

        <p style="font-family: 'Merriweather', serif;">
          <strong>Vision Statement:</strong><br>
          To be the leading institution for healthcare assistant training and a trusted provider of comprehensive, holistic health and psychological services, recognized for our commitment to excellence, accessibility, and the well-being of individuals, families, and communities worldwide.
        </p>

        <p style="font-family: 'Merriweather', serif;">
          <strong>Services We Provide:</strong><br>
          • Training for Healthcare Assistants: Establishing and operating a reputable institution to equip healthcare assistants with skills and knowledge for patient care.<br>
          • Training and Personal Development in Psychology: Offering programs for personal and professional growth in the field of psychology.<br>
          • Provision of Trained Healthcare Professionals: Supplying skilled healthcare professionals to various health organizations.<br>
          • Accessible, Affordable, and Culturally Sensitive Healthcare Services: Offering general healthcare services that prioritize accessibility, affordability, and cultural sensitivity for diverse populations.<br>
          • Psychological Services (Online and Onsite).<br>
          • Partnerships and Consultation:<br>
          – Strategic Partnerships with healthcare organizations, educational institutions, and community groups.<br>
          – Consultation Services for health facilities, educational institutions, and related organizations.
        </p>
      </div>

      <!-- Right Section -->
      <div class="col-lg-5 text-center">
        <img
          src="/img/missions.jpg"
          alt="KarePoint Editor"
          class="img-fluid rounded shadow-sm mb-3"
        />

        <div style="    background: linear-gradient(
      rgba(2, 102, 22, 0.7),
      rgba(0, 0, 0, 0.7)
    );" class="p-4  text-white rounded">
          <h5 class="mb-0 fw-bold fst-italic" style="font-family: 'Lobster', cursive;">
            “Empowering minds, healing hearts, and transforming healthcare—one life at a time.”
          </h5>
        </div>

  
      </div>

    </div>
  </div>
</section>

<section style="background: linear-gradient(rgba(2,102,22,0.7), rgba(0,0,0,0.7));margin-top: 1cm; " class="text-white services-section py-5" data-aos="fade-right"
>
  <div class="container text-center">
    <span class="badge bg-light text-success mb-2">What We Offer</span>
    <h1 class="fw-bold mb-4 maintexthero">Guiding You Toward Mental Wellness</h1>
    <p class="text-light mx-auto mb-5" style="max-width:720px;">
      At KarePoint, we provide compassionate psychological services designed to heal, empower, and restore balance.
    </p>

    <div class="row align-items-center g-4">
      <!-- Left Service 1 -->
      <div class="col-lg-5 order-lg-1" data-aos="zoom-out"
>
        <div class="card bg-dark bg-opacity-50 text-light border-0 p-3 rounded-4 service-card">
          <img src="/img/terapy.jpeg" class="card-img-top rounded-3 service-img" style="height:350px;object-fit:cover;" alt="">
          <div class="card-body">
            <h4>Sleep therapy and Counseling</h4>
            <p>One-on-one sessions to help you overcome anxiety, depression, and stress with personalized care.</p>
            <a href="#" class="btn btn-light text-success fw-bold">Contact</a>
          </div>
        </div>
      </div>

      <!-- Right Service 2 -->
      <div class="col-lg-5 offset-lg-2 order-lg-2" data-aos="zoom-out"
>
        <div class="card bg-dark bg-opacity-50 text-light border-0 p-3 rounded-4 service-card">
          <img src="/img/group.jpeg" class="card-img-top rounded-3 service-img" style="height:350px;object-fit:cover;" alt="">
          <div class="card-body">
            <h4>Group & Family Counseling</h4>
            <p>Strengthen communication and understanding within families and relationships through supportive sessions.</p>
            <a href="#" class="btn btn-light text-success fw-bold">Contact</a>
          </div>
        </div>
      </div>

     

      <!-- Left Service 3 -->
      <div class="col-lg-5 order-lg-4" data-aos="zoom-out"
>
        <div class="card bg-dark bg-opacity-50 text-light border-0 p-3 rounded-4 service-card">
          <img src="/img/mentalcounching.jpeg" class="card-img-top rounded-3 service-img" style="height:350px;object-fit:cover;" alt="">
          <div class="card-body">
            <h4>Stress & Emotional Wellness Coaching</h4>
            <p>Learn to manage emotions, reduce burnout, and cultivate peace of mind for everyday living.</p>
            <a href="#" class="btn btn-light text-success fw-bold">Contact</a>
          </div>
        </div>
      </div>

      <!-- Right Service 4 -->
      <div class="col-lg-5 offset-lg-2 order-lg-5" data-aos="zoom-out"
>
        <div class="card bg-dark bg-opacity-50 text-light border-0 p-3 rounded-4 service-card">
          <img src="/img/Meditation.jpg" class="card-img-top rounded-3 service-img" style="height:350px;object-fit:cover;" alt="">
          <div class="card-body">
            <h4>Mindfulness & Meditation</h4>
            <p>Develop mindfulness practices to reduce stress and enhance your overall well-being.</p>
            <a href="#" class="btn btn-light text-success fw-bold">Contact</a>
          </div>
        </div>
      </div>

      <!-- Left Service 5 -->
      <div class="col-lg-5 order-lg-6" data-aos="zoom-out"
>
        <div class="card bg-dark bg-opacity-50 text-light border-0 p-3 rounded-4 service-card">
          <img src="/img/nappy.jpg" class="card-img-top rounded-3 service-img" style="height:350px;object-fit:cover;" alt="">
          <div class="card-body">
            <h4>Cognitive Behavioral Therapy</h4>
            <p>Structured therapy to address negative thought patterns and improve emotional health.</p>
            <a href="#" class="btn btn-light text-success fw-bold">Contact</a>
          </div>
        </div>
      </div>

      <!-- Right Service 6 -->
      <div class="col-lg-5 offset-lg-2 order-lg-7" data-aos="zoom-out"
>
        <div class="card bg-dark bg-opacity-50 text-light border-0 p-3 rounded-4 service-card">
          <img src="/img/couching.jpg" class="card-img-top rounded-3 service-img" style="height:350px;object-fit:cover;" alt="">
          <div class="card-body">
            <h4>Self-Care & Life Coaching</h4>
            <p>Personal guidance to create routines and habits for balanced mental and emotional wellness.</p>
            <a href="#" class="btn btn-light text-success fw-bold">Contact</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>




<!-- TESTIMONIALS -->
<section class="py-5 bg-white text-center" data-aos="fade-left"
>
  <div class="container">
    <h1 class="fw-bold mb-3 text-success maintexthero">Testimonials</h1>
    <p class="text-dark mb-5 merriweather">We’ve combined years of psychology experience with modern therapy techniques and compassionate care.</p>

    <!-- Infinite Swiping Testimonials -->
    <div id="testimonialCarousel" class="carousel slide carousel-dark" data-bs-ride="carousel">
      <div class="carousel-inner">
        <!-- Slide 1 -->
        <div class="carousel-item active">
          <div class="d-flex justify-content-center gap-4 flex-wrap">
            <div class="testimonial-card">
              <img src="/img/niger2.jpg" class="rounded-4 shadow-sm mb-3" alt="">
              <h5 class="text-success">Jane Doe</h5>
              <p class="text-dark merriweather">“The therapy sessions completely changed my perspective and improved my emotional wellbeing.”</p>
            </div>
            <div class="testimonial-card">
              <img src="/img/niger5.jpg" class="rounded-4 shadow-sm mb-3" alt="">
              <h5 class="text-success">John Smith</h5>
              <p class="text-dark merriweather">“Professional and compassionate, the team at KarePoint made me feel at ease immediately.”</p>
            </div>
            <div class="testimonial-card">
              <img src="/img/niger6.jpg" class="rounded-4 shadow-sm mb-3" alt="">
              <h5 class="text-success">Mary Johnson</h5>
              <p class="text-dark merriweather">“Highly recommend! Their modern therapy techniques are truly transformative.”</p>
            </div>
          </div>
        </div>

        <!-- Slide 2 (duplicate for infinite loop effect) -->
        <div class="carousel-item">
          <div class="d-flex justify-content-center gap-4 flex-wrap">
            <div class="testimonial-card">
              <img src="/img/test1.jpg" class="rounded-4 shadow-sm mb-3" alt="">
              <h5 class="text-success">Glory Chi Chi</h5>
              <p class="text-dark merriweather">“The therapy sessions completely changed my perspective and improved my emotional wellbeing.”</p>
            </div>
            <div class="testimonial-card">
              <img src="/img/test2.jpg" class="rounded-4 shadow-sm mb-3" alt="">
              <h5 class="text-success">Nelson Will</h5>
              <p class="text-dark merriweather">“Professional and compassionate, the team at KarePoint made me feel at ease immediately.”</p>
            </div>
            <div class="testimonial-card">
              <img src="/img/test4.jpg" class="rounded-4 shadow-sm mb-3" alt="">
              <h5 class="text-success"> Wayne Bill</h5>
              <p class="text-dark merriweather">“Highly recommend! Their modern therapy techniques are truly transformative.”</p>
            </div>
          </div>
        </div>
      </div>
      <!-- Carousel controls -->
      <button class="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
        <span class="carousel-control-prev-icon bg-success rounded-circle p-2" aria-hidden="true"></span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
        <span class="carousel-control-next-icon bg-success rounded-circle p-2" aria-hidden="true"></span>
      </button>
    </div>
  </div>
</section>


<!-- FAQ -->






  <!-- footer -->

<footer class="bgsec text-muted py-5 border-top mx-3 mb-3">
    <div class="container">
      <div class="row gy-4 align-items-start">
        <!-- Logo + About -->
        <div class="col-lg-5 col-md-6">
          <div class="d-flex align-items-center mb-3">
            <!-- <img src="/img/karepoint logo 101.png" alt="Logo" width="60" height="60" class="me-2"> -->
              <a class="navbar-brand d-flex align-items-center" id="h1Font"
              id="h1Font" href="#" style="-webkit-text-stroke: 1.5px black;">
        <img src="/img/karepoint.png" alt="karepoint logo"  class="img-fluid me-2" style="height: 170px; width: auto;">
        <span class="fw-bold fs-1 text-success"><i>karepoint</i></span>
      </a>
          </div>
          <p class="small text-dark fs-5" id="demax">
            karepoint empowers people to transform raw their lives into clear, compelling visuals —
            making insights easier to share, understand, and act on.
          </p>
          <div class="d-flex gap-3 mt-3">
            <a href="https://www.facebook.com/duke.mma/" class="text-dark fs-4"><i class="bi bi-facebook "></i></a>
            <a href="https://www.instagram.com/nextdoor_therapy/" class="text-dark fs-4"><i class="bi bi-instagram"></i></a>
            <a href="https://www.linkedin.com/in/duke-ezikpe-mma-mmba-86374a162/" class="text-dark fs-4"><i class="bi bi-linkedin"></i></a>
            <a href="https://www.youtube.com/@DUKEEZIKPEMMA" class="text-dark fs-4"><i class="bi bi-youtube"></i></a>
          </div>
        </div>

        <!-- Footer Links -->
        <div class="col-lg-2 col-md-3 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">Company</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="#orgCarousel" id="demax" class=" text-dark text-decoration-none">Enterprises</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Integrations</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Changelog</a></li>
          </ul>
        </div>

        <div class="col-lg-2 col-md-4 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">Materials</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Tutorials</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Blog</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Support</a></li>
          </ul>
        </div>

        

        <div class="col-lg-2 col-md-4 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">navigation</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="./home.html" id="demax" class=" text-dark text-decoration-none">Home</a></li>
            <li><a href="./about.html" id="demax" class=" text-dark text-decoration-none">About</a></li>
            <li><a href="./blog.html" id="demax" class=" text-dark text-decoration-none">Blog</a></li>
            <li><a href="./contact.html" id="demax" class=" text-dark text-decoration-none">Contact</a></li>
          </ul>
        </div>
      </div>

      <hr class="my-4">

      <!-- Bottom -->
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-center text-success fw-bold fs-5">
        <p class="mb-2 mb-md-0">© 2025 karepoint. All rights reserved.</p>
        <div class="d-flex gap-3"> 
          <a href="#" class="text-success text-decoration-none">Privacy Policy</a>
          <a href="#" class="text-success text-decoration-none">Terms of Service</a>
          <a href="#" class="text-success text-decoration-none">Cookies Settings</a>
        </div>
      </div>
    </div>
</footer>


<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>



  <script>
  const videos = document.querySelectorAll(".video-player");
  videos.forEach(video => {
    video.addEventListener("click", () => {
      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
      }
    });
  });
</script>

  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script>
      AOS.init();

    </script>
    <script>
      AOS.init({
        once: false
      });
    </script>
</body>

</html>
contact.html: <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>karepoint</title>
     <link rel="stylesheet" href="style.css">
  <link rel="shortcut icon" href="/img/karepoint logo 101.png" type="image/x-icon">
  <link rel="stylesheet" href="/asset/css/bootstrap.min.css">
  <link rel="stylesheet" href="/asset/css/bootstrap-grid.css">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Carattere&family=Imperial+Script&family=Lobster+Two:ital,wght@0,400;0,700;1,400;1,700&family=Merriweather:ital,opsz,wght@0,18..144,300..900;1,18..144,300..900&display=swap"
    rel="stylesheet">
</head>
<body class="overflow-x-hidden ">
     <nav id="nav" class="navbar navbar-expand-md mx-3" style="border-radius: 0 0 20px 20px;">
    <div class="container-fluid">

      <!-- Brand -->
      <a class="navbar-brand d-flex align-items-center" 
 href="#" style="-webkit-text-stroke: 1.5px black; ">
        <img src="/img/karepoint.png" alt="karepoint logo"  class="img-fluid me-2" style="height: 80px; width: auto;">
        <span class="fw-bold fs-2 text-success" ><i>karepoint</i></span>
      </a>

      <!-- Toggler -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse"
        aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Collapsible content -->
      <div class="collapse navbar-collapse justify-content-center" id="navbarCollapse">

        <!-- Nav links -->
        <ul class="navbar-nav mb-2 mb-md-0 gap-4 fs-5 text-dark align-items-center" style="font-weight: 500;">
          <li class="nav-item"><a class="nav-link active text-dark" id="demax" href="./home.html">Home</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./about.html">About</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./contact.html">Health-care</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./blog.html">Blog</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./contact.html">Book session</a></li>

          <!-- Get Help button (only visible inside collapsed menu on small screens) -->
          <li class="nav-item d-md-none mt-3">
            <a href="./contact.html" id="demax" class="btn btn-dark rounded-5 fs-5 fw-bold px-4 py-2">Get help +</a>
          </li>
        </ul>
      </div>

      <!-- Get Help button (visible only on medium and larger screens) -->
      <div class="d-none d-md-block">
        <a href="#" id="demax" class="btn btn-dark fs-5 rounded-5 fw-bold px-4 py-2">Get help +</a>
      </div>
    </div>
  </nav>

  <!--Main content-->
  <main class="container-fluid">
    <div class="row colcolor " style="border-radius:0px 0px 90px 90px; overflow: visible; margin-bottom: 150px;">
        <div class="col-lg-7 col-md-12 col-12  mb-3 mb-sm-0 mt-5">
            <div class="contactContent mx-5 ">
                <h1 style="font-size: 7vw;" id="h1Font">Contact us</h1>
                <p id="demax" class="fs-3">We would love to hear from you.</p>
            </div>
        </div>
        <div class="col-lg-5 col-md-12 ">
            <img src="/img/greeen illustration.png" style="border-radius: 50px; max-height: 470px;" alt="" class="img-fluid img" >
        </div>
    </div>

    <!--contact form-->
    <div class="row align-items-center g-lg-5 py-5" id="row">
      <div class="col-lg-7  text-lg-start animate-on-scroll animate-left">
        <button class="btn ps-1 pe-4  d-flex  text-white btn-outline-secondary contact-card" >
          <div class="question me-2 bord rounded-2">❔</div>
          <h6 class="mt-2 ">Contact</h6>
        </button>
        <h1 class="display-5 fw-bold text-black mt-3" id="demax"><i>Get in touch</i></h1>
        <p class="fs-5 mb-4 " id="demax">Have questions or need professional guidance? <br>
        We’re here to help you take the next step toward healing and growth. <br>
Get in touch with us through any of the following platforms: WhatsApp, Facebook, Instagram, or Email.
        </p>
        <div class="contact-card d-flex align-items-center justify-content-between p-3 rounded-3 mb-3 col-sm-12">
          <div class="d-flex align-items-center gap-3">
            <span class="icon bord p-2 rounded">📧</span>
            <div>
              <h3 class="text-white" style="font-family:Lobster Two, sans-serif;" class="mb-1">Email us</h3>
              <p class="m-0  fs-5 fw-bold" id="demax">info@karepoinths.com <br> duke.official2000.com</p>
            </div>
          </div>
          <span class="arrow arrows rounded-circle ">➜</span>
        </div>

        <div class="contact-card d-flex align-items-center justify-content-between p-3 rounded-3 mb-3">
          <div class="d-flex align-items-center gap-3">
            <span class="icon bord p-2 rounded">📞</span>
            <div>
              <h3 class="text-white" style="font-family:Lobster Two, sans-serif;" class="mb-1">Call us</h3>
              <p class="m-0 fs-5 fw-bold" id="demax">+234 703 109 1472</p>
            </div>
          </div>
          <span class="arrow arrows rounded-circle ">➜</span>
        </div>

        <div class="contact-card d-flex align-items-center justify-content-between p-3 rounded-3">
          <div class="d-flex align-items-center gap-3">
            <span class="icon bord p-2 rounded">📍</span>
            <div>
              <h3 class="text-white" style="font-family:Lobster Two, sans-serif;" class="mb-1">Our location</h3>
              <p class="m-0  fs-5 fw-bold" id="demax">Wuse 2, oppostie AP plaza, Abuja.</p>
            </div>
          </div>
          <span class="arrow arrows rounded-circle ">➜</span>
        </div>
      </div>

    <div class="col-md-10 mx-auto mt-5 col-lg-5 m-3 animate-on-scroll animate-right">
      <form class="p-4 p-md-5 rounded-5 form" id="contactForm">
        <div class="form-floating mb-3">
          <input type="text" class="form-control input rounded-3" id="nameInput" placeholder="Name">
          <label for="nameInput">Name</label>
        </div>
        <div class="form-floating mb-3">
          <input type="email" class="form-control input rounded-3" id="emailInput" placeholder="name@example.com">
          <label for="emailInput">Email</label>
        </div>
        <div class="form-floating mb-3">
          <textarea class="form-control input message rounded-3" placeholder="Leave a message here" id="messageInput"
            style="height: 350px;"></textarea>
          <label for="messageInput">Message</label>
        </div>
        <button class="w-100 btn-lg but rounded-3 fs-3 submit" id="demax" type="submit">Submit</button>
      </form>
    </div>
  </div>
   <p class="fs-5 mb-4"  style="font-family: Merriweather, serif; color: black;"><span class="text-success text-decoration-underline me-2">Notice:</span>Whatsoever messages/information submitted here goes to the organisation's Email.</p>
  </main>


  <footer class="bgsec text-muted py-5 border-top mx-3 mb-3">
    <div class="container">
      <div class="row gy-4 align-items-start">
        <!-- Logo + About -->
        <div class="col-lg-5 col-md-6">
          <div class="d-flex align-items-center mb-3">
            <!-- <img src="/img/karepoint logo 101.png" alt="Logo" width="60" height="60" class="me-2"> -->
              <a class="navbar-brand d-flex align-items-center" id="h1Font"
              id="h1Font" href="#" style="-webkit-text-stroke: 1.5px black;">
        <img src="/img/karepoint.png" alt="karepoint logo"  class="img-fluid me-2" style="height: 170px; width: auto;">
        <span class="fw-bold fs-1 text-success"><i>karepoint</i></span>
      </a>
          </div>
          <p class="small text-dark fs-5" id="demax">
            karepoint empowers people to transform raw their lives into clear, compelling visuals —
            making insights easier to share, understand, and act on.
          </p>
          <div class="d-flex gap-3 mt-3">
            <a href="https://www.facebook.com/duke.mma/" class="text-dark fs-4"><i class="bi bi-facebook "></i></a>
            <a href="https://www.instagram.com/nextdoor_therapy/" class="text-dark fs-4"><i class="bi bi-instagram"></i></a>
            <a href="https://www.linkedin.com/in/duke-ezikpe-mma-mmba-86374a162/" class="text-dark fs-4"><i class="bi bi-linkedin"></i></a>
            <a href="https://www.youtube.com/@DUKEEZIKPEMMA" class="text-dark fs-4"><i class="bi bi-youtube"></i></a>
          </div>
        </div>

        <!-- Footer Links -->
        <div class="col-lg-2 col-md-3 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">Company</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="#orgCarousel" id="demax" class=" text-dark text-decoration-none">Enterprises</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Integrations</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Changelog</a></li>
          </ul>
        </div>

        <div class="col-lg-2 col-md-4 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">Materials</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Tutorials</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Blog</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Support</a></li>
          </ul>
        </div>

        

        <div class="col-lg-2 col-md-4 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">navigation</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="./home.html" id="demax" class=" text-dark text-decoration-none">Home</a></li>
            <li><a href="./about.html" id="demax" class=" text-dark text-decoration-none">About</a></li>
            <li><a href="./blog.html" id="demax" class=" text-dark text-decoration-none">Blog</a></li>
            <li><a href="./contact.html" id="demax" class=" text-dark text-decoration-none">Contact</a></li>
          </ul>
        </div>
      </div>

      <hr class="my-4">

      <!-- Bottom -->
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-center text-success fw-bold fs-5">
        <p class="mb-2 mb-md-0">© 2025 karepoint. All rights reserved.</p>
        <div class="d-flex gap-3"> 
          <a href="#" class="text-success text-decoration-none">Privacy Policy</a>
          <a href="#" class="text-success text-decoration-none">Terms of Service</a>
          <a href="#" class="text-success text-decoration-none">Cookies Settings</a>
        </div>
      </div>
    </div>
  </footer>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

   <script>
      
      
      const elements = document.querySelectorAll('.animate-on-scroll');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      }, { threshold: 0.2 });
      
      elements.forEach(el => observer.observe(el));


     document.getElementById("contactForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    let formData = {
      name: document.getElementById("nameInput").value,
      email: document.getElementById("emailInput").value,
      message: document.getElementById("messageInput").value
    };

    let response = await fetch("https://formspree.io/f/xrbywpev", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      alert("Message sent successfully!");
    } else {
      alert("Oops! Something went wrong.");
    }
  });
    </script>
</body>
</html>
blog.html:<!doctype html>
<html lang="en">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>KarePoint — Mental Health Blog</title>

  <link rel="stylesheet" href="https://unpkg.com/aos@2.3.4/dist/aos.css">
  <link rel="stylesheet" href="style.css">
  <!-- Bootstrap -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

  <!-- Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Lobster&family=Merriweather:wght@400;700&display=swap"
    rel="stylesheet">

  <style>
    body {
      font-family: "Merriweather", serif;
      background-color: #f8f9fa;
    }

    /* --- Card Hover --- */
    .card {
      border-radius: 1rem;
      transition: all 0.3s ease-in-out;
      overflow: hidden;
    }

    .card:hover {
      transform: translateY(-6px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.25);
    }

    /* --- Image Zoom --- */
    .card img {
      transition: transform 0.4s ease;
    }

    .card:hover img {
      transform: scale(1.05);
    }

    /* --- Buttons --- */
    .btn-dark {
      background-color: black;
      border: none;
      transition: all 0.3s ease;
    }

    .btn-dark:hover {
      background-color: #026616;
      color: white;
    }

    /* --- Sticky Right Column --- */
    @media (min-width: 992px) {
      .sticky-side {
        position: sticky;
        top: 2rem;
      }
    }

    /* --- Section Titles --- */
    .maintexthero {
      font-family: "Lobster", cursive;
    }

    /* === Cards & Hover Effects === */
    .card {
      transition: all 0.3s ease-in-out;
      border-radius: 0.9rem;
    }

    .card:hover {
      transform: translateY(-6px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    }

    .card img {
      transition: transform 0.4s ease;
    }

    .card:hover img {
      transform: scale(1.05);
    }

    /* === Buttons === */
    .btn-dark {
      background-color: #026616;
      border: none;
      transition: 0.3s;
    }

    .btn-dark:hover {
      background-color: black;
      color: white;
    }

    .btn-outline-dark:hover {
      background-color: #026616;
      color: white;
    }

    /* === Headings === */
    h2,
    h4,
    h5 {
      font-family: "Lobster", cursive;
      color: #026616;
    }

    /* Make all h6 readable */
    h6 {
      font-family: "Merriweather", serif;
      font-weight: 600;
      color: #000;
    }

    /* === Newsletter Input === */
    input.form-control {
      max-width: 350px;
    }

    @media (max-width: 768px) {
      input.form-control {
        width: 100%;
        margin-bottom: 10px;
      }
    }

    /* === Category Badges === */
    .badge {
      padding: 0.6rem 1.2rem;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    }

    .badge:hover {
      background-color: #026616;
      color: #fff;
      transform: scale(1.1);
    }

    .fixed-img {
      width: 100px;
      height: 80px;
      object-fit: cover;
      flex-shrink: 0;
      /* Prevents image from shrinking */
    }

    /* Main container */
    .main-section {
      background-color: rgba(235, 237, 238, 0.28);
      box-shadow: 0px 5px 50px rgba(0, 0, 0, 0.6);
      margin-top: 2rem;
      border-radius: 40px;
      padding: 2rem;
    }

    /* Left column */
    .left-column {
      background: rgba(255, 255, 255, 0.9);
    }

    .avatar {
      width: 50px;
      height: 50px;
      object-fit: cover;
    }

    /* Social item styling */
    .social-item {
      transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
      border-radius: 20px;
      margin-bottom: 1rem;
    }

    .social-item:hover {
      transform: translateY(-5px) scale(1.02);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
      background-color: rgba(255, 255, 255, 0.95);
    }

    .social-img {
      width: 70px;
      height: 70px;
      object-fit: cover;
      border-radius: 50px;
      flex-shrink: 0;
    }

    .counter {
      min-width: 50px;
      font-size: 1.2rem;
      color: #6c757d;
      font-weight: 300;
    }

    @media (max-width: 768px) {
      .left-column {
        text-align: center;
      }

      .left-column .avatar {
        margin: 0 auto;
      }

      .social-item {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .social-item .flex-grow-1 {
        margin-top: 0.5rem;
      }
    }
  </style>
</head>

<body class="text-dark">
  <nav id="nav" class="navbar navbar-expand-md mx-3" style="border-radius: 0 0 20px 20px;">
    <div class="container-fluid" >


      <a class="navbar-brand d-flex align-items-center" href="#" style="-webkit-text-stroke: 1.5px black; ">
        <img src="/img/karepoint.png" alt="karepoint logo" class="img-fluid me-2" style="height: 80px; width: auto;">
        <span class="fw-bold fs-2 text-success"><i>karepoint</i></span>
      </a>

      <!-- Toggler -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse"
        aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Collapsible content -->
      <div class="collapse navbar-collapse justify-content-center" id="navbarCollapse">

        <!-- Nav links -->
        <ul class="navbar-nav mb-2 mb-md-0 gap-4 fs-5 text-dark align-items-center" style="font-weight: 500;">
          <li class="nav-item"><a class="nav-link active text-dark" id="demax" href="./home.html">Home</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./about.html">About</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./blog.html">Blog</a></li>
          <li class="nav-item"><a class="nav-link text-dark" id="demax" href="./contact.html">Contact</a></li>

          <!-- Get Help button (only visible inside collapsed menu on small screens) -->
          <li class="nav-item d-md-none mt-3">
            <a href="./contact.html" id="demax" class="btn btn-dark rounded-5 fs-5 fw-bold px-4 py-2">Get help +</a>
          </li>
        </ul>
      </div>

      <!-- Get Help button (visible only on medium and larger screens) -->
      <div class="d-none d-md-block">
        <a href="#" id="demax" class="btn btn-dark fs-5 rounded-5 fw-bold px-4 py-2">Get help +</a>
      </div>
    </div>
  </nav>
  <div class="container-fluid py-5 px-4 px-md-5">


  </div>

  <div class="row g-4 mx-5">
    <!-- Left Column -->
    <div class="col-lg-8">
      <h1 class="fw-bold maintexthero display-5 mb-3" data-aos="fade-right">
        The <span style="color:#026616;">Art</span> of Healing: Building a <span style="color:#026616;">Healthy</span>
        Mental Space
      </h1>
      <p class="text-muted fw-semibold mb-4">KarePoint · Mental Health · <span style="color:#026616;">5 min read</span>
      </p>

      <!-- Featured Card -->
      <div class="card text-light border-0 mb-5"
        style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 40px; "
        data-aos="zoom-out">
        <video style="height: 100vh;" autoplay loop muted src="/video/blog.mp4"></video>
        <!-- <img src="/img/core3.jpg" class="card-img-top" alt="feature"> -->
        <div class="card-body">
          <p>This article explores how environment, routine, and supportive practices contribute to psychological
            well-being. Practical tips for individuals, families, and workplaces.</p>
          <blockquote class="blockquote border-start border-3 ps-3 border-light">
            <p class="mb-0">Good mental wellness is not just recovering from difficulties; it's an ongoing investment in
              yourself and your relationships.</p>
          </blockquote>
          <p class="mt-3 small">From creating calming spaces to choosing the right therapy approach, KarePoint guides
            you through choices that support long-term mental health.</p>
          <div class="text-center">
            <button class="btn btn-dark rounded-circle px-3">+</button>
          </div>
        </div>
      </div>

      <!-- Section Title -->
      <h1 class="fw-bold my-5 text-center maintexthero">
        <span style="color:#026616;">Best</span> Article For <span style="color:#026616;">You</span>
      </h1>

      <!-- Article Cards -->
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        <div class="col">
          <div class="card text-light border-0 h-100"
            style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px;"
            data-aos="zoom-out">

            <img src="/img/woder.jpg" class="card-img-top" alt="a1">
            <div class="card-body">
              <small>Wellness · 7 min read</small>
              <h6 class="mt-2 text-dark fw-bold">THE TRIUMPH, THE TWIST AND THE TUMULTUOUS MENTAL HEALTH EFFECT</h6>
              <p class="small">Erin Callan was one of the rare individuals who seemed to master everything she
                undertook. At 13 she was on top of her gymnasts in New York due to her super intelligent and athletic
                prowess (she earned the name ‘Wonder Child’).</p>
              <a href="https://www.facebook.com/share/p/16diXwvpio/" class="btn btn-dark btn-sm rounded-pill border">Read more
                →</a>
            </div>
          </div>
        </div>

        <div class="col">
          <div class="card text-light border-0 h-100"
            style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
            data-aos="zoom-out">
            <img src="/img/death.jpg" class="card-img-top" alt="a2">
            <div class="card-body">
              <small>Community · 10 min read</small>
              <h6 class="mt-2 text-dark fw-bold">'$15,000 child support broke him'- Experts Unpack Nigerian Doctor's
                Tragic Death</h6>
              <p class="small">Dr Ikenna Erinne, a 36-year-old Nigerian cardiologist in the US, tragically took his own
                life after a court ordered him to pay $15,000 monthly in child support Legal expert.</p>
              <a href="https://www.legit.ng/nigeria/1638844-expert-legal-insight-child-support-based-nigerian-doctor-kills-court-order/"
                class="btn btn-dark btn-sm rounded-pill border">Read more →</a>
            </div>
          </div>
        </div>

        <div class="col">
          <div class="card text-light border-0 h-100"
            style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
            data-aos="zoom-out">
            <img src="/img/happy.jpg" class="card-img-top" alt="a3">
            <div class="card-body">
              <small>Wellness · 8 min read</small>
              <h6 class="mt-2 text-dark fw-bold">Make every moment count towards your overall happiness by Duke Ezikpe
                Mma</h6>
              <p class="small">In this piece, mental health specialist Duke Ezikpe Mma reflects on the fleeting nature
                of time and the power of intentional joy. Drawing from personal anecdotes and psychological insight, he
                encourages readers to be present, cherish each moment, and find joy, even in life’s uncertainties </p>
              <a href="https://www.legit.ng/editorial/opinion/1646462-make-moment-count-happiness/"
                class="btn btn-dark btn-sm rounded-pill border">Read more →</a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column -->
    <div class="col-lg-4">
      <div class="sticky-side">
        <div class="d-flex flex-column gap-3">
          <div class="card text-light border-0"
            style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
            data-aos="zoom-out">
            <img src="/img/emotions.jpg" class="card-img-top" alt="therapy">
            <div class="card-body">
              <small>Therapy · 7 min read</small>
              <h6 class="mt-2 text-dark fw-bold">Grief, gaslighting, and control: Lessons from Chacha Eke's emotional
                abuse story</h6>
              <p class="small">Therapist Duke Ezikpe Mma reflects on Chacha Eke's marriage ordeal, explaining how
                emotional abuse is often mistaken for normal stress and why it must be addressed</p>
              <a href="https://www.legit.ng/editorial/opinion/1653266-when-love-hurts-a-rough-patch-a-red-flag-emotional-abuse/"
                class="btn btn-dark btn-sm rounded-pill border">Read more →</a>
            </div>
          </div>

          <div class="card text-light border-0"
            style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
            data-aos="zoom-out">
            <img src="/img/david.jpg" class="card-img-top" alt="parenting">
            <div class="card-body">
              <small>Parenting · 10 min read</small>
              <h6 class="mt-2 text-dark fw-bold">Duke Ezikpe Mma</h6>
              <p class="small">In a world filled with over 7 billion people all seeking different things. From the
                fundamental quest for sustenance and shelter to the profound yearning for meaning, connection, an</p>
              <a href="https://www.facebook.com/share/p/16YMdUWVMb/" class="btn btn-dark btn-sm rounded-pill border">Read more
                →</a>
            </div>
          </div>

          <div class="card text-light border-0"
            style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
            data-aos="zoom-out">
            <div class="card-body">
              <h6>KarePoint Services</h6>
              <p class="small mb-2">Therapy, counselling, and workshops — support for you.</p>
              <a href="https://www.clippings.me/nextdoor_therapist" class="btn btn-dark btn-sm rounded-pill border">Learn More
                →</a>
            </div>
          </div>

          <div class="card text-light border-0 text-center"
            style="background: linear-gradient(rgba(2,102,22,0.9) 30%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
            data-aos="zoom-out">
            <div class="card-body">

            </div>
          </div>
        </div>
      </div>
    </div>
  </div> <!-- row end -->
  </div> <!-- container end -->



  <!-- Updates Section -->
  <div class="container-fluid my-5 px-4 px-md-5">
    <div class="row g-4 align-items-stretch">
      <!-- Left Block -->
      <div class="col-lg-6">
        <div class="p-4 rounded shadow-sm h-100"
          style="background: url(/img/mindpeace.jpg)center center /cover; color:white;">
          <h5 style="color: #026616;" class="">#21 Weekly Update</h5>
          <h2 style="color: #026616;" class="fw-bold ">KarePoint Updates</h2>
          <p style="color: #026616;">Latest updates from KarePoint Psychology Center — insights, therapy tips, and
            mental health awareness.</p>
          <button style="color: #026616;" class="btn btn-darkrounded-pill">View All</button>
        </div>
      </div>

      <!-- Right List -->
      <div class="col-lg-6">
        <div class="rounded shadow-sm p-4 h-100" style="background-color:#f8f9fa;">

          <div class="d-flex mb-3 align-items-start" data-aos="fade-right">
            <img src="/img/mind.jpg" class="img-fluid fixed-img rounded me-3" alt="">
            <div>
              <h6 class="fw-bold text-success">Mindfulness Exercises for Anxiety</h6>
              <small class="text-muted">5 mins read</small>
              <p>Grief, gaslighting, and control: Lessons from Chacha Eke's emotional abuse story</p>
              <a href="https://www.legit.ng/editorial/opinion/1653266-when-love-hurts-a-rough-patch-a-red-flag-emotional-abuse/"
                class="btn btn-dark btn-sm rounded-pill border">Read More →</a>
            </div>
          </div>

          <div class="d-flex mb-3 align-items-start" data-aos="fade-left">
            <img src="/img/bro.jpg" class="img-fluid fixed-img rounded me-3" alt="">
            <div>
              <h6 class="fw-bold text-success">Does Starting Over Late in Life Affect a Person’s Mental Health and Sense
                of Identity? By Duke Mma</h6>
              <small class="text-muted">7 mins read</small>
              <p>In this piece, mental health specialist Duke Ezikpe Mma examines how starting over late in life can
                impact mental health and identity...</p>
              <a href="https://legit.ng/1648695-does-starting-late-life-affect-a-persons-mental-health-sense-identity-by-duke-mma.html"
                class="btn btn-dark btn-sm rounded-pill border">Read More →</a>
            </div>
          </div>

          <div class="d-flex mb-3 align-items-start" data-aos="fade-right">
            <img src="/img/stress.jpg" class="img-fluid fixed-img rounded me-3" alt="">
            <div>
              <h6 class="fw-bold text-success">ARE YOU STRESSED OR PSYCHOLOGICALLY DISTRESSED?</h6>
              <small class="text-muted">6 mins read</small>
              <p>Amanda is a 35-year-old who lived in Abuja, she is very successful but for a while struggles to find
                peace...</p>
              <a href="https://medium.com/@dukeezikpemma/are-you-stressed-or-psychologically-distressed-8df757908949"
                class="btn btn-dark btn-sm rounded-pill border">Read More →</a>
            </div>
          </div>

          <div class="d-flex align-items-start" data-aos="fade-left">
            <img src="/img/womensday.jpg" class="img-fluid fixed-img rounded me-3" alt="">
            <div>
              <h6 class="fw-bold text-success">Empowering Women's Mental Health: A Call to Action (Happy Women Day)</h6>
              <small class="text-muted">8 mins read</small>
              <p>As we celebrate International Women's Day today, March 8th, it is essential to acknowledge and
                appreciate women's resilience...</p>
              <a href="https://medium.com/@dukeezikpemma/empowering-womens-mental-health-a-call-to-action-happy-women-day-3e2c7d891a2a"
                class="btn btn-dark btn-sm rounded-pill border">Read More →</a>
            </div>
          </div>

        </div>
      </div>


      <!-- 💚 Health & Wellness Section -->
      <div class="container-fluid my-5 px-4 px-md-5">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h4 class="fw-bold text-white" style="background-color:#026616; padding:10px 15px; border-radius:5px;">🧠
            Mental Health & Wellness</h4>
          <button class="btn btn-outline-dark btn-sm rounded-pill border">View All</button>
        </div>

        <div class="row g-4">
          <div class="col-md-4 d-flex">
            <div class="card border-0 shadow-lg flex-fill"
              style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px;"
              data-aos="zoom-out">
              <img src="/img/sad.jpg" class="card-img-top" alt="">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title text-white">How Therapy Helps With Anxiety</h5>
                <p class="card-text">
                  The world we find ourselves in is filled with ups and downs, which makes individuals experience
                  different emotions at different times.
                  Therapy provides tools to manage anxiety, understand triggers, and develop coping strategies.
                  Learning mindfulness and relaxation techniques can reduce stress.
                  Regular therapy sessions help build emotional resilience.
                  Support from professionals empowers individuals to face challenges confidently.
                </p>
                <small class="mt-auto text-light">Jan 29, 2025 • 4 min read</small>
              </div>
            </div>
          </div>

          <div class="col-md-4 d-flex">
            <div class="card border-0 shadow-lg flex-fill"
              style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px;"
              data-aos="zoom-out">
              <img src="/img/sleep.jpg" class="card-img-top" alt="">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title text-white">The Science of Good Sleep</h5>
                <p class="card-text">
                  Understanding how mental health connects deeply with sleep quality and rest is crucial.
                  Poor sleep can increase stress, anxiety, and depression.
                  Maintaining a consistent sleep schedule and creating a restful environment enhances sleep quality.
                  Mindfulness and relaxation techniques before bed improve rest.
                  Proper sleep supports emotional regulation, cognitive function, and overall wellbeing.
                </p>
                <small class="mt-auto text-light">Jan 25, 2025 • 5 min read</small>
              </div>
            </div>
          </div>

          <div class="col-md-4 d-flex">
            <div class="card border-0 shadow-lg flex-fill"
              style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
              data-aos="zoom-out">
              <img src="/img/focus.jpg" class="card-img-top" alt="">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title text-white">Yoga for Calm and Focus</h5>
                <p class="card-text">
                  Simple yoga practices can help calm the mind and enhance focus.
                  Breathing exercises reduce stress and promote mindfulness.
                  Gentle stretches release physical tension and encourage relaxation.
                  Practicing yoga daily improves concentration, mood, and resilience.
                  Even short sessions can positively impact mental clarity and emotional balance.
                </p>
                <small class="mt-auto text-light">Jan 20, 2025 • 6 min read</small>
              </div>
            </div>
          </div>
        </div>

        <!-- 💬 Therapy & Healing Section -->
        <div class="container-fluid my-5 px-4 px-md-5">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h4 class="fw-bold text-white" style="background-color:#026616; padding:10px 15px; border-radius:5px;">💬
              Therapy & Healing</h4>
            <button class="btn btn-outline-dark btn-sm rounded-pill border">View All</button>
          </div>

          <div class="row g-4">
            <div class="col-md-4 d-flex">
              <div class="card border-0 shadow-lg flex-fill"
                style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
                data-aos="zoom-out">
                <img src="/img/stigma.jpg" class="card-img-top" alt="">
                <div class="card-body d-flex flex-column">
                  <h5 class="card-title text-white">Breaking the Stigma of Therapy</h5>
                  <p class="card-text">
                    Seeking help is a sign of strength, not weakness.
                    Many people hesitate because of societal judgments, but therapy is becoming more accepted.
                    Talking openly about mental health reduces stigma.
                    Therapy empowers individuals to understand their emotions deeply.
                    It provides practical strategies to cope with life challenges effectively.
                  </p>
                  <small class="mt-auto text-light">Jan 15, 2025 • 4 min read</small>
                </div>
              </div>
            </div>

            <div class="col-md-4 d-flex">
              <div class="card border-0 shadow-lg flex-fill"
                style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
                data-aos="zoom-out">
                <img src="/img/behavours.jpg" class="card-img-top" alt="">
                <div class="card-body d-flex flex-column">
                  <h5 class="card-title text-white">Cognitive Behavioral Therapy Explained</h5>
                  <p class="card-text">
                    CBT helps reshape negative thought patterns into positive ones.
                    It focuses on understanding the link between thoughts, feelings, and behaviors.
                    Practicing CBT techniques improves emotional control.
                    It can help reduce anxiety, depression, and stress effectively.
                    Consistent practice empowers individuals to face challenges with confidence.
                  </p>
                  <small class="mt-auto text-light">Jan 10, 2025 • 5 min read</small>
                </div>
              </div>
            </div>

            <div class="col-md-4 d-flex">
              <div class="card border-0 shadow-lg flex-fill"
                style="background: linear-gradient(rgba(2,102,22,0.9) 70%, rgba(0,0,0,0.9)); color: white; padding: 20px; border-radius: 8px; "
                data-aos="zoom-out">
                <img src="/img/depression.jpg" class="card-img-top" alt="">
                <div class="card-body d-flex flex-column">
                  <h5 class="card-title text-white">Finding Hope After Depression</h5>
                  <p class="card-text">
                    Recovery from depression is possible with the right support and tools.
                    Stories of hope inspire others to seek help.
                    Professional therapy, community support, and self-care are key elements.
                    Understanding triggers and coping mechanisms reduces relapse chances.
                    Sharing experiences helps break isolation and rebuild emotional strength.
                  </p>
                  <small class="mt-auto text-light">Jan 8, 2025 • 7 min read</small>
                </div>
              </div>
            </div>
          </div>





          <main class="container-fluid py-5 main-section">
            <div class="row g-4 align-items-start">

              <!-- Left column: title + description + CTA -->
              <div class="col-12 col-md-5 col-lg-4">
                <div class="h-100 d-flex flex-column justify-content-start left-column p-3 rounded">
                  <div class="d-flex align-items-center mb-3 gap-2">
                    <img src="/img/duke.png" alt="avatar" class="rounded-circle avatar">
                    <img src="/img/duke.png" alt="avatar" class="rounded-circle avatar">
                  </div>

                  <h1 class="display-6 fw-bold">Mr Duke<br><small class="text-muted h6">social media handle</small></h1>

                  <p class="text-dark">
                    KarePoint Psychology Center — short updates and links to our social pages.
                    Click any image or title to open the social media page.
                  </p>
                </div>
              </div>

              <!-- Right column: list of social links -->
              <div class="col-12 col-md-7 col-lg-8">
                <div class="list-group">

                  <!-- Social Link Template -->
                  <a href="https://www.facebook.com/duke.mma/" target="_blank"
                    class="list-group-item list-group-item-action social-item d-flex gap-3 py-3" data-aos="fade-left">
                    <div class="d-flex align-items-center pe-3 counter">#21</div>
                    <img src="/img/facebook.jpg" alt="Facebook post" class="social-img">
                    <div class="flex-grow-1">
                      <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1">Facebook — KarePoint Update</h5>
                        <small class="text-muted">2 min read</small>
                      </div>
                      <p class="mb-0 text-muted">Short excerpt or status text from the update. Click to open our
                        Facebook page.</p>
                    </div>
                  </a>

                  <a href="https://www.instagram.com/nextdoor_therapy/" target="_blank"
                    class="list-group-item list-group-item-action social-item d-flex gap-3 py-3" data-aos="fade-right">
                    <div class="d-flex align-items-center pe-3 counter">#20</div>
                    <img src="/img/instagram.jpg" alt="Instagram post" class="social-img">
                    <div class="flex-grow-1">
                      <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1">Instagram — New Story</h5>
                        <small class="text-muted">7 min</small>
                      </div>
                      <p class="mb-0 text-muted">Eye-catching image and short caption linking to our Instagram profile.
                      </p>
                    </div>
                  </a>

                  <a href="https://www.linkedin.com/in/duke-ezikpe-mma-mmba-86374a162/" target="_blank"
                    class="list-group-item list-group-item-action social-item d-flex gap-3 py-3" data-aos="fade-left">
                    <div class="d-flex align-items-center pe-3 counter">#19</div>
                    <img src="/img/LinkedIn.jpg" alt="LinkedIn post" class="social-img">
                    <div class="flex-grow-1">
                      <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1">LinkedIn — Professional Article</h5>
                        <small class="text-muted">15 min read</small>
                      </div>
                      <p class="mb-0 text-muted">Article highlight or professional update linking to our LinkedIn page.
                      </p>
                    </div>
                  </a>

                  <a href="https://www.youtube.com/@DUKEEZIKPEMMA" target="_blank"
                    class="list-group-item list-group-item-action social-item d-flex gap-3 py-3" data-aos="fade-right">
                    <div class="d-flex align-items-center pe-3 counter">#18</div>
                    <img src="/img/youtube.jpg" alt="YouTube post" class="social-img">
                    <div class="flex-grow-1">
                      <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1">YouTube — New Video</h5>
                        <small class="text-muted">10 min</small>
                      </div>
                      <p class="mb-0 text-muted">Watch our latest video on mental wellbeing. Click to open our YouTube
                        channel.</p>
                    </div>
                  </a>

                </div>
              </div>
            </div>
          </main>


          <!-- 📨 Categories & Newsletter -->


          <div class="p-5 shadow-sm mx-auto" style=" background: linear-gradient(rgba(2,102,22,0.9) 70%70%, rgba(27, 27, 27, 0.9)); color: white; padding: 20px; border-radius:20px; margin-top: 2cm;">
            <h4 class=" text-white text-center" style="font-size: 40px;">Get in Touch with Us!</h4>
            <p class="text-light text-center">Have questions or want to reach out? Send us a message and we’ll get back to you soon.
            </p>
            <form class="d-flex flex-column flex-sm-row justify-content-center align-items-center">
              <input type="email" class="form-control me-sm-2 mb-3 mb-sm-0" placeholder="Your email">
              <button class="btn btn-light px-4 rounded-pill"><a href="./contact.html" class="text-decoration-none text-black fs-4">Contact</a> </button>
            </form>
          </div>

        </div>

        <footer class="bgsec text-muted py-5 border-top mx-3 mb-3">
    <div class="container">
      <div class="row gy-4 align-items-start">
        <!-- Logo + About -->
        <div class="col-lg-5 col-md-6">
          <div class="d-flex align-items-center mb-3">
            <!-- <img src="/img/karepoint logo 101.png" alt="Logo" width="60" height="60" class="me-2"> -->
              <a class="navbar-brand d-flex align-items-center" id="h1Font"
              id="h1Font" href="#" style="-webkit-text-stroke: 1.5px black;">
        <img src="/img/karepoint.png" alt="karepoint logo"  class="img-fluid me-2" style="height: 170px; width: auto;">
        <span class="fw-bold fs-1 text-success"><i>karepoint</i></span>
      </a>
          </div>
          <p class="small text-dark fs-5" id="demax">
            karepoint empowers people to transform raw their lives into clear, compelling visuals —
            making insights easier to share, understand, and act on.
          </p>
          <div class="d-flex gap-3 mt-3">
            <a href="https://www.facebook.com/duke.mma/" class="text-dark fs-4"><i class="bi bi-facebook "></i></a>
            <a href="https://www.instagram.com/nextdoor_therapy/" class="text-dark fs-4"><i class="bi bi-instagram"></i></a>
            <a href="https://www.linkedin.com/in/duke-ezikpe-mma-mmba-86374a162/" class="text-dark fs-4"><i class="bi bi-linkedin"></i></a>
            <a href="https://www.youtube.com/@DUKEEZIKPEMMA" class="text-dark fs-4"><i class="bi bi-youtube"></i></a>
          </div>
        </div>

        <!-- Footer Links -->
        <div class="col-lg-2 col-md-3 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">Company</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="#orgCarousel" id="demax" class=" text-dark text-decoration-none">Enterprises</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Integrations</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Changelog</a></li>
          </ul>
        </div>

        <div class="col-lg-2 col-md-4 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">Materials</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Tutorials</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Blog</a></li>
            <li><a href="#" id="demax" class=" text-dark text-decoration-none">Support</a></li>
          </ul>
        </div>

        

        <div class="col-lg-2 col-md-4 col-6">
          <h3 id="h1Font" class="fs-2 text-decoration-underline" style="color: #014412;">navigation</h3>
          <ul class="list-unstyled fs-5">
            <li><a href="./home.html" id="demax" class=" text-dark text-decoration-none">Home</a></li>
            <li><a href="./about.html" id="demax" class=" text-dark text-decoration-none">About</a></li>
            <li><a href="./blog.html" id="demax" class=" text-dark text-decoration-none">Blog</a></li>
            <li><a href="./contact.html" id="demax" class=" text-dark text-decoration-none">Contact</a></li>
          </ul>
        </div>
      </div>

      <hr class="my-4">

      <!-- Bottom -->
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-center text-success fw-bold fs-5">
        <p class="mb-2 mb-md-0">© 2025 karepoint. All rights reserved.</p>
        <div class="d-flex gap-3"> 
          <a href="#" class="text-success text-decoration-none">Privacy Policy</a>
          <a href="#" class="text-success text-decoration-none">Terms of Service</a>
          <a href="#" class="text-success text-decoration-none">Cookies Settings</a>
        </div>
      </div>
    </div>
</footer>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
        <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
        <script>
          AOS.init();

        </script>
        <script>
          AOS.init({
            once: false
          });
        </script>
</body>

</html>
Now please this is the style.css please you know what to do please do so
#h1Font{
    line-height: 7.5vw;
}

 body {
      /* background:linear-gradient(140deg,  #0501f850, white 50%,  #0501f850 );  */
      height: 100vh;
      background-repeat: no-repeat;
      height: 100%;
      background-attachment: fixed; /* keeps it stable while scrolling */
    background-size: cover;
}

.carousel-logo {
  max-height: 200px;
  width: 30%;              /* each image takes up about 1/3 of the space */
  object-fit: contain;
  border-radius: 15px;
  transition: all 0.3s ease;
}

/* 👇 Adjust sizes for smaller screens */
@media (max-width: 992px) {
  .carousel-logo {
    width: 28%;  /* slightly smaller so 3 can fit better */
    max-height: 150px;
  }
}

@media (max-width: 768px) {
  .carousel-logo {
    width: 30%;
    max-height: 120px;
  }
}

@media (max-width: 576px) {
  .carousel-logo {
    width: 32%;
    max-height: 100px;
  }
}

#nav{
    background: rgba(0, 0, 0, 0.233);
    border: 4px solid rgba(8, 8, 8, 0.507);
     box-shadow: 0 5px 30px rgba(18, 153, 0, 0.925);
}


#demax, .navul
 {
  font-family: "Merriweather", serif;
  font-optical-sizing: auto;
  font-weight: weight;
  font-style: italic;
  font-variation-settings:"width" 100;
}
#h1Font{
  font-family: "Lobster Two", sans-serif;
  font-weight: 700;
  font-style: normal;
}
.featurette2{
    background: #02661b;
    margin: 0px -100px;
    overflow-x: hidden;
 
}
.submit:active{
  border:2px solid white;
  color: white;
  background:#02661b;
}

.img{
  transform: translateY(17%);
}
.duke{
  /* padding: 10px; */
  background-color: #49392e;
}
.navul{
  text-wrap:wrap;
}

  #orgCarousel .carousel-item {
    transition: transform 5s ease-in-out; /* controls smoothness */
  }

.card1{
  background-color: #f7b4e0;
  box-shadow: 0 5px 30px #eb16c7;
}
.card2{
  background-color: #C9FF83;
  box-shadow: 0 5px 30px #00ec00;
}
.card3{
  background-color: #FFD76F;
  box-shadow: 0 5px 30px  #d35f00;
}

.bgsec{
    background: rgba(0, 0, 0, 0.233);
    border: 4px solid rgba(8, 8, 8, 0.507);
    /* height: 100px; */
     box-shadow: 0 5px 30px rgba(18, 153, 0, 0.925);
     border-radius: 40px;
}

.colcolor{
  height: 45vh;
  background: linear-gradient(180deg, white,#02661b7e);
  
};

.colcolor1{
  height: 45vh;
  background: linear-gradient(180deg, white,#02661b7e);
  
};

#shin {
      background: linear-gradient(180deg, #006e1c  30%, rgba(0, 0, 0, 0.356) 100%);
      border: 1px solid rgba(255, 255, 255, 0.2);
    };

.bord {
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: linear-gradient(180deg, #006e1c  30%, rgba(0, 0, 0, 0.356) 100%);
    }

.form{
      background: linear-gradient(180deg, #039416d7 );
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

.contact-card {
      background: linear-gradient(180deg, #039416d7 30%, rgba(0, 0, 0, 0.582) 100%);
      border: 1px solid rgba(255, 255, 255, 0.15);
      transition: all 0.3s ease;
    }

    .contact-card:hover {
      background: linear-gradient(180deg, #0588016c 30%, rgba(47, 0, 255, 0.356) 100%);
      transform: translateY(-10px);
      scale: 1.1;
      text-decoration: dashed;
    }

    .contact-card h6 {
      font-weight: 600;
      color: white;
    }

    .contact-card p {
      font-size: 0.9rem;
    }

    .contact-card .icon {
      font-size: 1.5rem;
    }

    .contact-card .arrow {
      font-size: 1.3rem;
      color: white;
    }

    .arrow {
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: px;
      padding: 0px 7px;
      background-color: rgba(79, 80, 80, 0.521);
    }
.form-floating > label {
  color: rgba(255, 255, 255, 0.85);
}

.form-floating > .form-control:focus ~ label,
.form-floating > .form-control:not(:placeholder-shown) ~ label,
.form-floating > textarea:focus ~ label,
.form-floating > textarea:not(:placeholder-shown) ~ label {
  color: #0f0f0f !important;
  opacity: 1 !important;
}

 /* body{
            background-color: green;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        } */
        .loading1{
            height: 260px;
            width: 260px;
            border-radius: 50%;
            border-block-start: 7px solid #0079BB;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: one 7s linear infinite ;
        }
        .loading2{
            height: 240px;
            width: 240px;
            border-radius: 50%;
            border-block-start: 7px solid #02661b;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: two 7s linear infinite;
        }
        .loading3{
            height: 220px;
            width: 220px;
            border-radius: 50%;
            border-block-start: 7px solid #0079BB;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: three 7s linear infinite;
        }
        .loading4{
            height: 200px;
            width: 200px;
            border-radius: 50%;
            border-block-start: 7px solid #02661b;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: four 7s linear infinite;
        }
        .loading5{
            height: 180px;
            width: 180px;
            border-radius: 50%;
            border-block-start: 7px solid #0079BB;
            animation: five 7s linear infinite;
             display: flex;
            justify-content: center;
            align-items: center;
        }
        .loading6{
            height: 160px;
            width: 160px;
            border-radius: 50%;
            border-block-start: 7px solid #02661b;
            animation: six 7s linear infinite;
        }

        @keyframes one {
            from{
                transform: rotate(0deg);
            }
            to{
                transform: rotate(-360deg);
            }            
        }
        @keyframes two {
            from{
                transform: rotate(0deg);
            }
            to{
                transform: rotate(-360deg);
            }            
        }
        @keyframes three {
            from{
                transform: rotate(0deg);
            }
            to{
                transform: rotate(-360deg);
            }            
        }
        @keyframes four {
            from{
                transform: rotate(0deg);
            }
            to{
                transform: rotate(-360deg);
            }            
        }
        @keyframes five {
            from{
                transform: rotate(0deg);
            }
            to{
                transform: rotate(-360deg);
            }            
        }
        @keyframes six {
            from{
                transform: rotate(0deg);
            }
            to{
                transform: rotate(-360deg);
            }            
        }



    @keyframes flicker {
     0%,5%,15%,25%,35%,45%,55%,65%,75%,85%,95%,100%{
        opacity: 1;
      }
     2.5%,10%,20%,30%,40%,50%,60%,70%,80%,90%{
        opacity: 0;
      }
    }


.cross-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
}

/* subtle grid of crosses */
.cross-bg::before,
.cross-bg::after {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background-image: 
    linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px);
  background-size: 60px 60px;
  animation: moveCross 40s linear infinite;
  opacity: 0.15;
}

.cross-bg::after {
  background-size: 80px 80px;
  animation-direction: reverse;
  opacity: 0.1;
}

@keyframes moveCross {
  from {
    transform: translate(0, 0) rotate(0deg);
  }
  to {
    transform: translate(60px, 60px) rotate(360deg);
  }
}

