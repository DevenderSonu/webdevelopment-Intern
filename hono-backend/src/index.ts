import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'

import {
  OpenAPIHono,
  createRoute,
  z
} from '@hono/zod-openapi'

import { cors } from 'hono/cors'

const app = new OpenAPIHono()

app.use('/images/*', serveStatic({ root: './public' }))

app.use('*', cors())

app.get('/', (c) => {
  return c.html(`

  <html>

    <head>

      <title>Hono Backend</title>

      <style>

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        body{
          height:100vh;

          background-image:url('/images/hero.png');
          background-size:cover;
          background-position:center;
          background-repeat:no-repeat;

          font-family:Arial, sans-serif;

          overflow:hidden;
        }

        .overlay{
          width:100%;
          height:100vh;

          background:rgba(0,0,0,0.60);

          display:flex;
          justify-content:space-between;
          align-items:center;

          padding:0 80px;

          color:white;
        }

        .left{
          width:50%;
        }

        .left h1{
          font-size:90px;
          line-height:1.1;
          font-weight:bold;
        }

        .blue{
          color:#38bdf8;

          display:inline-block;

          animation:moveText 3s ease-in-out infinite alternate;
        }

        .purple{
          color:#a855f7;
        }

        .center-content{
          position:absolute;

          top:8%;
          left:50%;

          transform:translateX(-50%);

          text-align:center;
        }

        .center-content h2{
          font-size:70px;
          margin-bottom:20px;
        }

        .center-content p{
          font-size:28px;
          color:#d1d5db;
        }

        .btn{
          margin-top:40px;

          padding:16px 40px;

          font-size:20px;
          font-weight:bold;

          color:white;

          background:transparent;

          border:3px solid #38bdf8;

          border-radius:12px;

          cursor:pointer;

          position:relative;

          overflow:hidden;

          transition:0.5s;
        }

        .btn::before{

          content:'';

          position:absolute;

          top:0;
          left:-100%;

          width:100%;
          height:100%;

          background:linear-gradient(
            to right,
            #38bdf8,
            #a855f7
          );

          transition:0.5s;

          z-index:-1;
        }

        .btn:hover::before{
          left:0;
        }

        .btn:hover{
          color:white;

          transform:scale(1.08);

          box-shadow:0 0 25px #38bdf8;
        }

        @keyframes moveText{

          0%{
            transform:translateX(-30px);
          }

          100%{
            transform:translateX(30px);
          }

        }

      </style>

    </head>

    <body>

      <div class="overlay">

        <div class="left">

          <h1>
            BUILD <br>

            <span class="blue">
              YOUR APIS
            </span>

            <br>

            WITH <span class="purple">HONO</span>

          </h1>

          <button class="btn">
            GET STARTED
          </button>

        </div>

        <div class="center-content">

          <h2>
            HONO BACKEND
          </h2>

          <p>
            Welcomes SONU....
          </p>

        </div>

      </div>

    </body>

  </html>

  `)
})

const userRoute = createRoute({
  method: 'get',

  path: '/user',

  responses: {
    200: {
      description: 'User API Response',

      content: {
        'application/json': {
          schema: z.object({
            name: z.string(),
            role: z.string()
          })
        }
      }
    }
  }
})

app.openapi(userRoute, (c) => {
  return c.json({
    name: 'Sonu',
    role: 'Intern'
  })
})

app.doc('/docs', {
  openapi: '3.0.0',

  info: {
    title: 'Hono Backend API',
    version: '1.0.0'
  }
})

serve(
  {
    fetch: app.fetch,
    port: 4000
  },
  (info) => {
    console.log(`Server running on http://localhost:${info.port}`)
  }
)