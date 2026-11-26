import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {AUDIO_DURATIONS} from './audio-durations';
import {C, Card, CodeBlock, Header, Line, mono, Pill, Reveal} from './components';

const body: React.CSSProperties = {position: 'absolute', top: 330, left: 96, right: 96, bottom: 90};

/* ------------------------------------------------------------------ INTRO */
export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame, fps, config: {damping: 14, mass: 0.8}});
  const glow = interpolate(frame, [0, 40, 120], [0.35, 0.9, 0.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
      <div
        style={{
          ...mono,
          fontSize: 120,
          fontWeight: 800,
          color: C.cyan,
          opacity: glow,
          transform: `scale(${0.8 + pop * 0.2})`,
          letterSpacing: -4,
        }}
      >
        {'{ DB }'}
      </div>
      <Reveal delay={10}>
        <div style={{fontSize: 82, fontWeight: 800, textAlign: 'center', marginTop: 10}}>DB MUSICAL</div>
      </Reveal>
      <Reveal delay={18}>
        <div style={{fontSize: 34, color: C.muted, textAlign: 'center', marginTop: 12}}>
          Guía paso a paso para estudiantes de primer año
        </div>
      </Reveal>
      <Reveal delay={28}>
        <div style={{display: 'flex', gap: 14, marginTop: 42}}>
          <Pill>JavaFX 21</Pill>
          <Pill color={C.green}>Oracle 23ai</Pill>
          <Pill color={C.purple}>Docker</Pill>
          <Pill color={C.amber}>JDBC</Pill>
        </div>
      </Reveal>
    </div>
  );
};

/* ------------------------------------------------------------------ CAPAS */
const layers = [
  {name: 'FXML (View)', desc: 'botones, campos, tabla', color: C.purple},
  {name: 'Controller', desc: '@FXML, eventos, validación', color: C.cyan},
  {name: 'Repository', desc: 'delega y traduce errores', color: C.green},
  {name: 'DAO', desc: 'el único que escribe SQL', color: C.amber},
  {name: 'Oracle DB', desc: 'tabla instrumento', color: C.red},
];

export const Capas: React.FC = () => (
  <>
    <Header n="01" kicker="Arquitectura" title="5 capas, una sola regla" sub="Cada clase hace una sola cosa." />
    <div style={body}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 900}}>
        {layers.map((l, i) => (
          <Reveal key={l.name} delay={i * 9}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: C.panel,
                border: `1px solid ${C.panel2}`,
                borderLeft: `5px solid ${l.color}`,
                borderRadius: 12,
                padding: '14px 22px',
                marginBottom: 12,
              }}
            >
              <div style={{...mono, fontSize: 26, fontWeight: 700, color: l.color}}>{l.name}</div>
              <div style={{fontSize: 20, color: C.muted}}>{l.desc}</div>
            </div>
            {i < layers.length - 1 ? (
              <div style={{...mono, fontSize: 22, color: C.muted, textAlign: 'center', marginTop: -6, marginBottom: 6}}>▼</div>
            ) : null}
          </Reveal>
        ))}
      </div>
      <div style={{position: 'absolute', right: 0, top: 20, width: 700}}>
        <Reveal delay={45}>
          <Card title="El modelo viaja" accent={C.cyan}>
            <Line color={C.text}>Instrumento</Line>
            <Line color={C.muted} indent={1}>id · nombre · descripción</Line>
            <Line color={C.muted} indent={1}>tipo · precio</Line>
            <div style={{marginTop: 16}}>
              <Pill color={C.green}>getPrecioConIva()</Pill>
            </div>
          </Card>
        </Reveal>
        <Reveal delay={58}>
          <Card title="Regla de oro" accent={C.red} style={{marginTop: 22}}>
            <div style={{fontSize: 26, lineHeight: 1.4}}>
              El Controller <span style={{color: C.red, fontWeight: 700}}>nunca</span> ve SQL.
              <br />
              Si Oracle falla, el error se queda en el Repository.
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  </>
);

/* ------------------------------------------------------------------ DOCKER */
export const Docker: React.FC = () => (
  <>
    <Header n="02" kicker="Docker" title="Primero, prender Oracle" sub="Todo lo demás depende de este paso." />
    <div style={body}>
      <div style={{position: 'absolute', left: 0, top: 10, width: 720}}>
        <CodeBlock
          title="terminal"
          lines={[
            {text: 'cd .../DB', color: C.muted},
            {text: 'docker compose up -d', color: C.green},
            {text: 'docker compose ps', color: C.cyan},
            {text: '// esperar: Up (healthy)', color: C.muted},
          ]}
        />
        <Reveal delay={20}>
          <div style={{marginTop: 20}}>
            <Pill color={C.green}>0.0.0.0:1521 → 1521/tcp</Pill>
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 0, top: 10, width: 900}}>
        <Card title="Datos de conexión" accent={C.cyan}>
          {[
            ['Host', 'localhost'],
            ['Puerto', '1521'],
            ['Service Name', 'FREEPDB1'],
            ['Usuario', 'system'],
            ['Contraseña', 'TuPassword123'],
          ].map(([k, v], i) => (
            <Reveal key={k} delay={10 + i * 6}>
              <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #22304F', padding: '10px 0'}}>
                <span style={{...mono, fontSize: 22, color: C.muted}}>{k}</span>
                <span style={{...mono, fontSize: 22, color: C.text, fontWeight: 700}}>{v}</span>
              </div>
            </Reveal>
          ))}
        </Card>
        <Reveal delay={48}>
          <div style={{marginTop: 18, fontSize: 22, color: C.muted, ...mono}}>
            ojdbc17 ya está en el pom.xml → no descargás nada
          </div>
        </Reveal>
      </div>
    </div>
  </>
);

/* ------------------------------------------------------------------ ORA-12505 */
export const Conexion: React.FC = () => (
  <>
    <Header n="03" kicker="Conexión" title="SID o Service Name: ahí está la trampa" sub="Mismo puerto, sintaxis distinta." />
    <div style={body}>
      <div style={{position: 'absolute', left: 0, top: 40, width: 800}}>
        <Reveal delay={4}>
          <Card title="❌ Así NO" accent={C.red}>
            <Line color={C.red}>jdbc:oracle:thin:@localhost:1521:FREEPDB1</Line>
            <div style={{marginTop: 18, fontSize: 23, color: C.muted, lineHeight: 1.5}}>
              Java cree que FREEPDB1 es un <strong style={{color: C.red}}>SID</strong>.
              <br />
              El listener no lo conoce →
            </div>
            <div style={{...mono, fontSize: 21, color: C.red, marginTop: 10}}>ORA-12505</div>
          </Card>
        </Reveal>
      </div>
      <Reveal delay={18}>
        <div style={{position: 'absolute', left: 840, top: 150, fontSize: 60, color: C.muted}}>→</div>
      </Reveal>
      <div style={{position: 'absolute', right: 0, top: 40, width: 800}}>
        <Reveal delay={26}>
          <Card title="✅ Así SÍ" accent={C.green}>
            <Line color={C.green}>jdbc:oracle:thin:@//localhost:1521/FREEPDB1</Line>
            <div style={{marginTop: 18, fontSize: 23, color: C.muted, lineHeight: 1.5}}>
              La barra <strong style={{color: C.green}}>//</strong> y la <strong style={{color: C.green}}>/</strong> indican
              <br />
              <strong style={{color: C.green}}>Service Name</strong>. Conecta al toque.
            </div>
            <div style={{marginTop: 18}}>
              <Pill color={C.green}>¡CONEXIÓN EXITOSA!</Pill>
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  </>
);

/* ------------------------------------------------------------------ TABLA */
export const Tabla: React.FC = () => (
  <>
    <Header n="04" kicker="Schema" title="Crear la tabla sin borrar nada" sub="Esto se llama idempotente." />
    <div style={body}>
      <div style={{position: 'absolute', left: 0, top: 10, width: 1000}}>
        <CodeBlock
          title="TablaInstrumentos.java"
          lines={[
            {text: 'BEGIN', color: C.cyan},
            {text: "  EXECUTE IMMEDIATE 'CREATE TABLE ...';", color: C.text, indent: 1},
            {text: 'EXCEPTION', color: C.amber},
            {text: '  WHEN OTHERS THEN', color: C.amber, indent: 1},
            {text: '    IF SQLCODE != -955 THEN RAISE; END IF;', color: C.green, indent: 2},
            {text: 'END;', color: C.cyan},
          ]}
        />
      </div>
      <div style={{position: 'absolute', right: 0, top: 10, width: 680}}>
        <Reveal delay={16}>
          <Card title="SQLCODE = -955" accent={C.green}>
            <div style={{fontSize: 23, lineHeight: 1.5}}>
              Es el <strong>ORA-00955</strong>: “el objeto ya existe”.
              <br />
              Se ignora. No hay DROP, así que <strong style={{color: C.green}}>no se pierden datos</strong>.
            </div>
          </Card>
        </Reveal>
        <Reveal delay={30}>
          <Card title="Cualquier otro error" accent={C.red} style={{marginTop: 20}}>
            <div style={{fontSize: 23, lineHeight: 1.5}}>
              Se relanza con <span style={{...mono, color: C.red}}>RAISE</span>.
              <br />
              Y ojo: el bloque termina con <span style={{...mono, color: C.amber}}>END;</span> (con punto y coma).
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  </>
);

/* ------------------------------------------------------------------ MODELO */
export const Modelo: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [30, 80], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const total = Math.round(100000 * (1 + 0.19) * p);

  return (
    <>
      <Header n="05" kicker="Modelo" title="El objeto que viaja entre capas" sub="Un POJO simple: atributos + getters + setters." />
      <div style={body}>
        <div style={{position: 'absolute', left: 0, top: 20, width: 760}}>
          <CodeBlock
            title="Instrumento.java"
            lines={[
              {text: 'int id', color: C.cyan},
              {text: 'String nombre', color: C.text},
              {text: 'String descripcion', color: C.text},
              {text: 'String tipo', color: C.text},
              {text: 'double precio', color: C.amber},
              {text: '', color: C.muted},
              {text: 'getPrecioConIva()  ← calculado', color: C.green},
            ]}
          />
        </div>
        <div style={{position: 'absolute', left: 820, top: 20, width: 440}}>
          <Reveal delay={8}>
            <Card title="Campo calculado" accent={C.green}>
              <div style={{...mono, fontSize: 22, color: C.muted}}>IVA = 19%</div>
              <div style={{...mono, fontSize: 44, color: C.text, marginTop: 18}}>
                {total.toLocaleString('es-CL')}
              </div>
              <div style={{...mono, fontSize: 20, color: C.green, marginTop: 6}}>100.000 → 119.000</div>
            </Card>
          </Reveal>
        </div>
        <div style={{position: 'absolute', right: 0, top: 250, width: 480}}>
          <Reveal delay={24}>
            <Card title="Para primero" accent={C.purple}>
              <div style={{fontSize: 22, lineHeight: 1.5}}>
                Dos constructores <strong>independientes</strong>.
                <br />
                Nada de <span style={{...mono, color: C.red}}>this(...)</span> encadenado.
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ DAO */
export const Dao: React.FC = () => (
  <>
    <Header n="06" kicker="DAO" title="El único que habla SQL" sub="Interfaz = contrato. Implementación = código." />
    <div style={body}>
      <div style={{position: 'absolute', left: 0, top: 10, width: 820}}>
        <CodeBlock
          title="InstrumentoDao.java"
          lines={[
            {text: 'interface InstrumentoDao {', color: C.cyan},
            {text: 'List<Instrumento> listar();', color: C.text, indent: 1},
            {text: 'void crear(Instrumento i);', color: C.text, indent: 1},
            {text: 'void actualizar(Instrumento i);', color: C.text, indent: 1},
            {text: 'void eliminar(int id);', color: C.text, indent: 1},
            {text: '}', color: C.cyan},
          ]}
        />
      </div>
      <div style={{position: 'absolute', left: 870, top: 10, width: 900}}>
        <CodeBlock
          title="InstrumentoDaoImpl.java"
          delay={12}
          lines={[
            {text: 'INSERT INTO instrumento', color: C.green},
            {text: '  (nombre, descripcion, tipo, precio)', color: C.text, indent: 1},
            {text: 'VALUES (?, ?, ?, ?);', color: C.amber, indent: 1},
            {text: '', color: C.muted},
            {text: 'UPDATE ... WHERE id = ?;', color: C.green},
            {text: 'DELETE ... WHERE id = ?;', color: C.red},
          ]}
        />
      </div>
      <Reveal delay={30}>
        <div style={{position: 'absolute', left: 0, top: 420, display: 'flex', gap: 16}}>
          <Pill color={C.green}>PreparedStatement con ?</Pill>
          <Pill color={C.cyan}>try-with-resources</Pill>
          <Pill color={C.purple}>Cierra solo la conexión</Pill>
        </div>
      </Reveal>
    </div>
  </>
);

/* ------------------------------------------------------------------ REPOSITORY */
export const Repository: React.FC = () => (
  <>
    <Header n="07" kicker="Repository" title="Acá se queda el error SQL" sub="El Controller recibe un mensaje, no un ORA-." />
    <div style={body}>
      <div style={{position: 'absolute', left: 0, top: 20, width: 1720, display: 'flex', alignItems: 'center', gap: 26}}>
        <Reveal delay={0}>
          <Pill color={C.red} style={{fontSize: 24, padding: '14px 22px'}}>SQLException</Pill>
        </Reveal>
        <Reveal delay={10}>
          <div style={{fontSize: 44, color: C.muted}}>→</div>
        </Reveal>
        <Reveal delay={18}>
          <Card title="InstrumentoRepositoryImpl" accent={C.green} style={{width: 620}}>
            <Line color={C.text}>catch (SQLException e) {'{'}</Line>
            <Line color={C.amber} indent={1}>registrarError(e);</Line>
            <Line color={C.green} indent={1}>throw new RepositoryException(</Line>
            <Line color={C.green} indent={2}>'No se pudo crear...', e);</Line>
            <Line color={C.text}>{'}'}</Line>
          </Card>
        </Reveal>
        <Reveal delay={30}>
          <div style={{fontSize: 44, color: C.muted}}>→</div>
        </Reveal>
        <Reveal delay={38}>
          <Pill color={C.green} style={{fontSize: 24, padding: '14px 22px'}}>RepositoryException</Pill>
        </Reveal>
      </div>
      <Reveal delay={48}>
        <div style={{position: 'absolute', left: 0, top: 330, width: 1720}}>
          <Card title="Resultado" accent={C.cyan}>
            <div style={{fontSize: 26, lineHeight: 1.55}}>
              El usuario ve: <strong style={{color: C.green}}>“No se pudo crear el instrumento.”</strong>
              <br />
              El ORA- queda guardado en el <span style={{...mono, color: C.amber}}>cause</span>, solo para debugging.
              <br />
              En el Controller: <span style={{...mono, color: C.red}}>ni un import java.sql</span>.
            </div>
          </Card>
        </div>
      </Reveal>
    </div>
  </>
);

/* ------------------------------------------------------------------ VIEW */
const columns = ['ID', 'Nombre', 'Descripción', 'Tipo', 'Precio', 'Precio + IVA', 'Acciones'];
const rows = [
  ['1', 'Guitarra', 'Acústica', 'cuerda', '75.000', '89.250', 'Editar  Eliminar'],
  ['2', 'Violín', 'Estudiante', 'cuerda_frotada', '100.000', '119.000', 'Editar  Eliminar'],
  ['3', 'Trombón', 'Tenor', 'viento', '150.000', '178.500', 'Editar  Eliminar'],
];

export const View: React.FC = () => (
  <>
    <Header n="08" kicker="View + Controller" title="Listar, crear, editar y eliminar" sub="Un mantenedor completo en una sola pantalla." />
    <div style={body}>
      <div style={{position: 'absolute', left: 0, top: 10, width: 1120}}>
        <Reveal delay={4}>
          <div style={{background: C.panel, border: `1px solid ${C.panel2}`, borderRadius: 12, overflow: 'hidden'}}>
            <div style={{display: 'grid', gridTemplateColumns: '60px 150px 190px 180px 120px 160px 220px', background: C.panel2}}>
              {columns.map((c) => (
                <div key={c} style={{...mono, fontSize: 16, color: C.cyan, padding: '12px 8px'}}>{c}</div>
              ))}
            </div>
            {rows.map((r, ri) => (
              <Reveal key={r[0]} delay={12 + ri * 10}>
                <div style={{display: 'grid', gridTemplateColumns: '60px 150px 190px 180px 120px 160px 220px', borderTop: '1px solid #22304F'}}>
                  {r.map((cell, ci) => (
                    <div
                      key={ci}
                      style={{
                        ...mono,
                        fontSize: 16,
                        padding: '14px 8px',
                        color: ci === 5 ? C.green : ci === 6 ? C.amber : C.text,
                      }}
                    >
                      {cell}
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal delay={40}>
          <div style={{marginTop: 16}}>
            <Pill color={C.green}>Precio + IVA = campo calculado del modelo</Pill>
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 0, top: 10, width: 560}}>
        <Reveal delay={16}>
          <Card title="✏️ Editar" accent={C.cyan}>
            <div style={{fontSize: 21, lineHeight: 1.45}}>
              Botón por fila → <strong>carga los datos</strong> en el formulario.
              <br />
              <span style={{...mono, color: C.cyan, fontSize: 19}}>idEnEdicion</span> decide:
              <br />
              crear o <strong>actualizar</strong>.
            </div>
          </Card>
        </Reveal>
        <Reveal delay={28}>
          <Card title="🗑️ Eliminar" accent={C.red} style={{marginTop: 18}}>
            <div style={{fontSize: 21, lineHeight: 1.45}}>
              <strong>Alert</strong> de confirmación.
              <br />
              Cancelar → no se borra nada.
            </div>
          </Card>
        </Reveal>
        <Reveal delay={40}>
          <Card title="➕ Nuevo" accent={C.purple} style={{marginTop: 18}}>
            <div style={{fontSize: 21}}>Vuelve al modo creación.</div>
          </Card>
        </Reveal>
      </div>
    </div>
  </>
);

/* ------------------------------------------------------------------ OUTRO */
export const Outro: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <Reveal delay={0}>
      <div style={{fontSize: 96, fontWeight: 800, color: C.green}}>¡Listo!</div>
    </Reveal>
    <Reveal delay={10}>
      <div style={{fontSize: 32, color: C.muted, marginTop: 8}}>Toda la guía está en <span style={{...mono, color: C.cyan}}>GUIA.md</span></div>
    </Reveal>
    <Reveal delay={20}>
      <div style={{display: 'flex', gap: 16, marginTop: 44, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1400}}>
        <Pill color={C.green}>✓ Docker + Oracle</Pill>
        <Pill color={C.green}>✓ Conexión JDBC</Pill>
        <Pill color={C.green}>✓ DAO + Repository</Pill>
        <Pill color={C.green}>✓ Precio + IVA</Pill>
        <Pill color={C.green}>✓ CRUD completo</Pill>
      </div>
    </Reveal>
    <Reveal delay={34}>
      <div style={{fontSize: 26, color: C.muted, marginTop: 50, ...mono}}>DB Musical · Duoc UC · Programación Orientada a Objetos</div>
    </Reveal>
  </div>
);

// Cada escena dura lo que dura su narración + una pausa de 0,7 s.
// Así el audio y la animación quedan sincronizados aunque cambies el guion.
const dur = (i: number) => Math.ceil((AUDIO_DURATIONS[i] + 0.7) * 30);

export const SCENES: Array<{name: string; duration: number; Component: React.FC}> = [
  {name: 'Intro', duration: dur(0), Component: Intro},
  {name: 'Capas', duration: dur(1), Component: Capas},
  {name: 'Docker', duration: dur(2), Component: Docker},
  {name: 'Conexion', duration: dur(3), Component: Conexion},
  {name: 'Tabla', duration: dur(4), Component: Tabla},
  {name: 'Modelo', duration: dur(5), Component: Modelo},
  {name: 'Dao', duration: dur(6), Component: Dao},
  {name: 'Repository', duration: dur(7), Component: Repository},
  {name: 'View', duration: dur(8), Component: View},
  {name: 'Outro', duration: dur(9), Component: Outro},
];
