import { Client } from '@neondatabase/serverless';

export default {
  async fetch(request, env, ctx) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,HEAD,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      const client = new Client(env.DATABASE_URL);
      await client.connect();

      // Traducimos columnas SQL -> propiedades que usa tu Card.jsx
      const { rows } = await client.query(`
        SELECT
          id,
          nombre,
          dureza_texto   AS "durezaTexto",
          dureza_valor   AS "durezaValor",
          tenacidad,
          fractura,
          raya,
          exfoliacion,
          peso_especifico AS "pesoEspecifico",
          estabilidad,
          estructura,
          descripcion,
          imagen
        FROM gemas
        ORDER BY id
      `);

      await client.end();

      return new Response(JSON.stringify(rows), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  },
};