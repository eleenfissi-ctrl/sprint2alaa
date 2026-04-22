package com.alaa.entities;

import java.util.Date;
import org.springframework.format.annotation.DateTimeFormat;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
public class Parfum {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idParfum; 

    @NotNull
    @Size(min = 4, max =25)
    private String nomParfum;

    @Min(10)
    @Max(1000)
    private double prixParfum;

    @Temporal(TemporalType.DATE)
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    @PastOrPresent
    private Date dateCreation;

    @ManyToOne
    private Genre genre;

    public Parfum() { super(); }

    public Parfum(String nomParfum, double prixParfum, Date dateCreation) {
        this.nomParfum = nomParfum;
        this.prixParfum = prixParfum;
        this.dateCreation = dateCreation;
    }

    public Long getIdParfum() { return idParfum; }
    public void setIdParfum(Long idParfum) { this.idParfum = idParfum; }
    public String getNomParfum() { return nomParfum; }
    public void setNomParfum(String nomParfum) { this.nomParfum = nomParfum; }
    public double getPrixParfum() { return prixParfum; }
    public void setPrixParfum(double prixParfum) { this.prixParfum = prixParfum; }
    public Date getDateCreation() { return dateCreation; }
    public void setDateCreation(Date dateCreation) { this.dateCreation = dateCreation; }
    public Genre getGenre() { return genre; }
    public void setGenre(Genre genre) { this.genre = genre; }

    @Override
    public String toString() {
        return "Parfum [idParfum=" + idParfum + ", nomParfum=" + nomParfum + 
               ", prixParfum=" + prixParfum + ", dateCreation=" + dateCreation + "]";
    }
}