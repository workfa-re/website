"use client";

import { useState } from "react";

const questions = [
    ["Was ist meine Aufgabe?", "Frag nach, bis du genau weißt, was du tun sollst und was du mitbringen musst."],
    ["Wann und wo treffen wir uns?", "Klärt den Treffpunkt, die Uhrzeit und die Dauer. Wer erwartet dich dort?"],
    ["Passt die Bezahlung?", "Prüfe den vereinbarten Betrag. In der App siehst du unter „Einstellungen“ bei JobBridge Pay, ob deine Auszahlung eingerichtet ist."],
    ["Wer weiß, wo ich bin?", "Sag deinen Eltern oder einer Vertrauensperson, wohin du gehst und wann du dich meldest."],
];

export function JobChecklist() {
    const [checked, setChecked] = useState<boolean[]>(() => questions.map(() => false));
    const total = checked.filter(Boolean).length;
    return <section className="job-check" aria-labelledby="check-title">
        <h2 id="check-title">Vor der Zusage</h2>
        <p className="caption" role="status">{total} von {questions.length} Fragen geklärt</p>
        <ul>
            {questions.map(([question, text], index) => <li key={question}>
                <label>
                    <input type="checkbox" checked={checked[index]} onChange={() =>
                        setChecked(previous => previous.map((value, i) => index === i ? !value : value))} />
                    <span><strong>{question}</strong>{text}</span>
                </label>
            </li>)}
        </ul>
    </section>;
}
