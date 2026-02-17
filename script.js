document.getElementById("ncForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const file1 = document.getElementById("photo_nc_1").files[0];
    const file2 = document.getElementById("photo_nc_2").files[0];
    const file3 = document.getElementById("photo_nc_3").files[0];

    const reader1 = new FileReader();
    const reader2 = new FileReader();
    const reader3 = new FileReader();

    Promise.all([
        file1 ? new Promise(res => { reader1.onload = () => res(reader1.result); reader1.readAsDataURL(file1); }) : Promise.resolve(null),
        file2 ? new Promise(res => { reader2.onload = () => res(reader2.result); reader2.readAsDataURL(file2); }) : Promise.resolve(null),
        file3 ? new Promise(res => { reader3.onload = () => res(reader3.result); reader3.readAsDataURL(file3); }) : Promise.resolve(null)
    ]).then(([photo1, photo2, photo3]) => {

        const data = {
            date: document.getElementById("date_nc").value,
            responsable: document.getElementById("responsable_declaration").value,
            fonction: document.getElementById("fonction").value,
            zone: document.getElementById("zone").value,
            type: document.getElementById("type_nc").value,
            gravite: document.getElementById("gravite").value,
            description: document.getElementById("description").value,
            action_corrective: document.getElementById("action_corrective").value,
            responsable_action: document.getElementById("responsable_action").value,
            action_preventive: document.getElementById("action_preventive").value,
            decision: document.getElementById("decision").value,
            photo1: photo1,
            photo2: photo2,
            photo3: photo3
        };

        fetch("https://script.google.com/macros/s/AKfycbxtkrALLuBM-0jWdzrcNfMCrtxsByf46kNYtqvCrCppba3KREIdkRQzcrRtMJ0M3Lmrsg/exec")
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(() => {
            alert("✅ Non-conformité enregistrée avec succès");
            document.getElementById("ncForm").reset();
        })
        .catch(error => {
            alert("❌ Erreur lors de l’enregistrement");
            console.error(error);
        });

    });

});



